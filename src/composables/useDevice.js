// useDevice.js
import { ref, onMounted, watch } from "vue";

export function useDevice() {
    const isMobile = ref(false);

    function checkDevice() {
        const ua = navigator.userAgent;
        const regex = /(Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini)/i;
        console.log(regex.test(ua));
        isMobile.value = regex.test(ua);
        return isMobile.value;
    }

    onMounted(() => {
        checkDevice();
        window.addEventListener("resize", checkDevice);
    });

    return {
        isMobile,
        checkDevice,
    };
}
