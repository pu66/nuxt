<template>
    <header>
       <NxNavbar :menu="mainMenu" @clicked="menuClicked"/>
    </header>
    <slot />
    <footer>
        <NxFooter>
            <p>© 2024 My Nuxt App. All rights reserved.</p>
        </NxFooter>
    </footer>
</template>

<script setup lang="ts">
// No script logic needed for this layout
// No script logic needed for this layout
import { link } from 'fs';
import type { NxLink, NxLinks } from '~~/types';

const mainMenu = [
    {
        name: 'Home',
       link: '/',
    },
   
    {
        name: 'Dashbord',
         link: '/dashboard',
    },
    {
        name: 'Settings',
         link: '/dashboard/settings',
    },
   
]as NxLinks;


function menuClicked(menuItem: NxLink) {
    console.log('Menu item clicked:', menuItem);
    if (menuItem.link) {
        // Navigate to the link if it exists
        navigateTo(menuItem.link);
    }
}
</script>
