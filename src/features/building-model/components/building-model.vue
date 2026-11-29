<script setup lang="ts">
import { useColorStore } from '@/features/spatial-stage/stores/color.store'
import type { SpatialSceneHandle } from '@/features/spatial-stage/types/scene.type'
import type { Device, Floor } from '@/shared/types/entity.type'
import { nextTick, onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from 'vue'
import { useBuildingCamera } from '../composables/use-camera'
import { useBuildingRenderer } from '../composables/use-renderer'
import { useBuildingScene } from '../composables/use-scene'

const props = defineProps<{
  buildingId: string | null
  floors: Floor[]
  devices: Map<string, Device[]>
}>()

const emit = defineEmits<{
  'camera-ready': [camera: ReturnType<typeof useBuildingCamera>]
  'camera-disposed': []
  'scene-ready': [buildingId: string]
  'marker-api-ready': [api: SpatialSceneHandle]
  'marker-api-disposed': []
}>()

const colorStore = useColorStore()

const canvasRef = useTemplateRef<HTMLDivElement>('canvas')
const isRendering = ref(false)

let renderer: ReturnType<typeof useBuildingRenderer> | null = null
let camera: ReturnType<typeof useBuildingCamera> | null = null

const scenes = useBuildingScene()

const waitUntilSceneReady = (buildingId: string) =>
  new Promise<void>((resolve) => {
    const timer = setInterval(() => {
      if (scenes.isBuildingLoading(buildingId)) return
      clearInterval(timer)
      resolve()
    }, 150)
  })

const attachBuilding = (buildingId: string) => {
  renderer?.attachScene(scenes.getOrCreateBuildingScene(buildingId).scene)
}

const showBuilding = async (buildingId: string, floors: Floor[]) => {
  if (!renderer || floors.length === 0 || isRendering.value) return

  isRendering.value = true
  try {
    if (scenes.isBuildingLoading(buildingId)) {
      await waitUntilSceneReady(buildingId)
    } else if (!scenes.hasBuildingScene(buildingId)) {
      await scenes.renderBuildingScene(buildingId, floors, props.devices, colorStore.colorOf)
    }
    attachBuilding(buildingId)
    emit('scene-ready', buildingId)
  } finally {
    isRendering.value = false
  }
}

const initialize = () => {
  if (!canvasRef.value) {
    console.warn('Scene canvas not available')
    return
  }
  renderer = useBuildingRenderer(canvasRef.value)
  if (!renderer) return

  camera = useBuildingCamera(renderer.camera, renderer.controls)
  emit('camera-ready', camera)

  emit('marker-api-ready', {
    mode: '3d',
    setDeviceColor: ({ deviceId, color, context }) => {
      if (!context.buildingId || !context.floorId) return
      scenes.setDeviceMarkerColor(context.buildingId, context.floorId, deviceId, color)
      colorStore.setColor(deviceId, color)
    },
    setFloorColor: ({ color, context }) => {
      if (!context.buildingId || !context.floorId) return
      scenes.setFloorSpaceColor(context.buildingId, context.floorId, color)
      colorStore.setColor(context.floorId, color)
    },
  })
}

onMounted(async () => {
  await nextTick()
  initialize()
  if (props.buildingId) void showBuilding(props.buildingId, props.floors)
})

onBeforeUnmount(() => {
  emit('marker-api-disposed')
  emit('camera-disposed')
  camera?.dispose()
  camera = null
})

watch(
  () => props.buildingId,
  (buildingId) => {
    renderer?.detachScene()
    if (buildingId) void showBuilding(buildingId, props.floors)
  },
)

watch(
  () => props.floors,
  (floors) => {
    if (props.buildingId && floors.length > 0 && !scenes.hasBuildingScene(props.buildingId)) {
      void showBuilding(props.buildingId, floors)
    }
  },
)
</script>

<template>
  <div ref="canvas" class="size-full pointer-events-auto" />
</template>
