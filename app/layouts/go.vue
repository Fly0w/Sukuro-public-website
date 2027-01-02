<!-- Pages d'arrivée des réseaux sociaux (/ig, /tt…) : ni menu ni pied de page, une seule action possible. -->
<template>
  <div class="relative flex min-h-screen flex-col bg-background">
    <div class="absolute right-3 top-3 z-10">
      <LanguageSwitcher />
    </div>
    <main class="flex flex-1 flex-col">
      <slot />
    </main>
  </div>
</template>
