
<script setup lang="ts">
import { computed } from 'vue'

const currentYear = computed(() => new Date().getFullYear())
</script>

<template>
     <footer class="bg-gradient-to-b relative from-primary to-blue-400 text-white py-12">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Main Footer Content -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
        <!-- Company Info -->
        <div class="space-y-4">
          <div class="flex items-center gap-2">
            <div class="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <span class="text-primary font-bold text-lg">🏠</span>
            </div>
            <h3 class="text-xl font-bold text-accent">Nerds rent</h3>
          </div>
          <p class="text-gray-200 text-sm leading-relaxed">
            Your trusted partner in finding the perfect houses and offices across Ethiopia. 
            We connect you with premium properties that match your lifestyle and business needs.
          </p>
          <div class="flex space-x-4">
            <a href="#" class="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300">
              <span class="text-sm">📘</span>
            </a>
            <a href="#" class="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300">
              <span class="text-sm">📷</span>
            </a>
            <a href="#" class="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300">
              <span class="text-sm">🐦</span>
            </a>
            <a href="#" class="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300">
              <span class="text-sm">💼</span>
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div class="space-y-4">
          <h4 class="text-lg font-semibold text-accent">Quick Links</h4>
          <ul class="space-y-2">
            <li><a href="#" class="text-gray-200 hover:text-accent transition-colors duration-300 text-sm">Home</a></li>
            <li><a href="#" class="text-gray-200 hover:text-accent transition-colors duration-300 text-sm">Properties</a></li>
            <li><a href="#" class="text-gray-200 hover:text-accent transition-colors duration-300 text-sm">About Us</a></li>
            <li><a href="#" class="text-gray-200 hover:text-accent transition-colors duration-300 text-sm">Contact</a></li>
            <li><a href="#" class="text-gray-200 hover:text-accent transition-colors duration-300 text-sm">Blog</a></li>
          </ul>
        </div>

        <!-- Services -->
        <div class="space-y-4">
          <h4 class="text-lg font-semibold text-accent">Services</h4>
          <ul class="space-y-2">
            <li><a href="#" class="text-gray-200 hover:text-accent transition-colors duration-300 text-sm">🏠 Houses for Rent</a></li>
            <li><a href="#" class="text-gray-200 hover:text-accent transition-colors duration-300 text-sm">🏢 Commercial Spaces</a></li>
            <li><a href="#" class="text-gray-200 hover:text-accent transition-colors duration-300 text-sm">🏗️ Property Management</a></li>
            <li><a href="#" class="text-gray-200 hover:text-accent transition-colors duration-300 text-sm">💰 Property Valuation</a></li>
            <li><a href="#" class="text-gray-200 hover:text-accent transition-colors duration-300 text-sm">📋 Legal Assistance</a></li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div class="space-y-4">
          <h4 class="text-lg font-semibold text-accent">Contact Info</h4>
          <div class="space-y-3">
            <div class="flex items-start gap-3">
              <span class="text-accent text-sm mt-1">📍</span>
              <div>
                <p class="text-gray-200 text-sm">Bole Road, Addis Ababa</p>
                <p class="text-gray-200 text-sm">Ethiopia</p>
              </div>
            </div>
            <div class="flex items-center gap-3">
              <span class="text-accent text-sm">📞</span>
              <p class="text-gray-200 text-sm">+251 11 123 4567</p>
            </div>
            <div class="flex items-center gap-3">
              <span class="text-accent text-sm">✉️</span>
              <p class="text-gray-200 text-sm">info@nerdsrent.com</p>
            </div>
            <div class="flex items-center gap-3">
              <span class="text-accent text-sm">🕒</span>
              <p class="text-gray-200 text-sm">Mon - Fri: 9:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Newsletter Section -->
      <div class="border-t border-white/20 pt-8 mb-8">
        <div class="flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h4 class="text-lg font-semibold text-accent mb-2">Stay Updated</h4>
            <p class="text-gray-200 text-sm">Get the latest property listings and market insights delivered to your inbox.</p>
          </div>
          <div class="flex w-full md:w-auto max-w-md">
            <input 
              type="email" 
              placeholder="Enter your email" 
              class="flex-1 px-4 py-3 rounded-l-lg bg-white/10 text-white placeholder-gray-300 border border-white/20 focus:outline-none focus:border-accent transition-colors duration-300"
            />
            <button class="px-6 py-3 bg-gradient-to-r from-accent to-yellow-400 text-primary font-semibold rounded-r-lg hover:from-accent/90 hover:to-yellow-400/90 transition-all duration-300">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="border-t border-white/20 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p class="text-gray-300 text-sm">
          © {{ currentYear }} Nerds rent. All rights reserved. Made with ☕ in Ethiopia.
        </p>
        <div class="flex gap-6">
          <a href="#" class="text-gray-300 hover:text-accent transition-colors duration-300 text-sm">Privacy Policy</a>
          <a href="#" class="text-gray-300 hover:text-accent transition-colors duration-300 text-sm">Terms of Service</a>
          <a href="#" class="text-gray-300 hover:text-accent transition-colors duration-300 text-sm">Cookie Policy</a>
        </div>
      </div>
    </div>

=
  </footer>
</template>

<style scoped>
.ethiopian-brown {
  color: #5E3B1E;
}
</style>
