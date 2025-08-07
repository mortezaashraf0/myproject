<template>
  <PortFo :pricebj="projectList" />
</template>

<script>
import { onMounted, onUnmounted, ref } from "vue";
import { startPriceUpdates, stopPriceUpdates } from "./services/priceService";
import PortFo from "./components/PortFo.vue";

export default {
  name: "App",
  setup() {
    const project = ref();
    const projectList = ref([]);
    const handlePriceChange = (event) => {
      console.log(event.detail, "event");


      const newProject = event.detail;
      project.value = { ...newProject };

      if (!newProject || !newProject.instrument) {
        return;
      }

      const index = projectList.value.findIndex(
        (item) => item.instrument === newProject.instrument
      );

      if (index !== -1) {
        projectList.value.splice(index, 1, { ...newProject });
      } else {
        projectList.value.push({ ...newProject });
      }
    };

    onMounted(() => {
      startPriceUpdates();

      window.addEventListener("mw-change", handlePriceChange);
    });

    onUnmounted(() => {
      stopPriceUpdates();
      window.removeEventListener("mw-change", handlePriceChange);
    });
    return {
      project,
      projectList,
    };
  },
  components: {
    PortFo,
  },
};
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>
