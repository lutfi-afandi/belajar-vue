<script setup>
defineProps(['type'])
</script>

<template>
    <div class="alert" :class="type">
        <slot></slot>
    </div>
</template>

<style scoped>
.success {
    background-color: white;
    color: green;
    font-family: 'Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif;
}
</style>