<script setup lang="ts">
import { ref, computed,provide } from 'vue'
import {  mockUsers } from '@/lib/mockData'

import Header from "@/components/ui/Header.vue"
import Footer from "@/components/Footer.vue"

const isSignedIn = ref(false)
const currentUser = ref(mockUsers[0] || null)

provide("currentUser",currentUser)

// Auth handlers
function handleSignIn() {
  isSignedIn.value = true
  currentUser.value = mockUsers[0]
}

function handleSignOut() {
  isSignedIn.value = false
  currentUser.value = null
}

</script>

<template>
  <div class="min-h-screen bg-background">
    <Header
      :isSignedIn="isSignedIn"
      :user="currentUser"
      @signIn="handleSignIn"
      @signOut="handleSignOut"
    />

    <main>
      <router-view /> 
    </main>
   <Footer/>
  </div>
</template>