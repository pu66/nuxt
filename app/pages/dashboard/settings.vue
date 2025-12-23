<template>
    <div>
        <h1>Settings</h1>
        <p>This is settings page</p>
    </div>
</template>

<script setup lang="ts">
    const attrs = useAttrs();
    const user = ref();
    user.value = attrs.user 

</script>