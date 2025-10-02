// ejercicio_1.js
const { createApp } = Vue;

const CharacterCard = {
  name: 'CharacterCard',
  props: {
    personaje: {
      type: Object,
      required: true
    }
  },
  template: `
    <article class="card" role="article" aria-label="Ficha de personaje">
      <h3 class="card-title">{{ personaje.nombre }} <small class="muted">#{{ personaje.id }}</small></h3>
      <p class="card-desc">{{ personaje.descripcion }}</p>
    </article>
  `
};

const App = {
  name: 'App',
  components: { CharacterCard },
  data() {
    return {
      filtro: '',
      personajes: [
        { id: '1', nombre: 'pikachu', descripcion: 'Roedor eléctrico con gran energía y simpatía.' },
        { id: '2', nombre: 'kakuna', descripcion: 'Fase inmóvil y dura; prepara su evolución.' },
        { id: '3', nombre: 'beedrill', descripcion: 'Insecto con aguijones; veloz y agresivo.' },
        { id: '4', nombre: 'metapod', descripcion: 'Crisálida inmóvil y resistente.' },
        { id: '5', nombre: 'rattata', descripcion: 'Roedor común de gran energía.' }
      ]
    };
  },
  computed: {
    personajesFiltrados() {
      if (!this.filtro) return this.personajes;
      const q = this.filtro.trim().toLowerCase();
      return this.personajes.filter(p =>
        p.nombre.toLowerCase().includes(q) ||
        p.descripcion.toLowerCase().includes(q)
      );
    }
  },
  template: `
    <main class="app container" aria-live="polite">
      <header class="header">
        <h1>Ejercicio 1: Componentes y Props</h1>
        <p class="lead">Lista de personajes (datos en <code>data()</code>) — usa la caja de búsqueda para filtrar.</p>
      </header>

      <section class="controls">
        <label for="search">Buscar personajes:</label>
        <input id="search" v-model="filtro" placeholder="ej. pikachu" />
      </section>

      <section class="grid" v-if="personajesFiltrados.length">
        <CharacterCard
          v-for="p in personajesFiltrados"
          :key="p.id"
          :personaje="p"
        />
      </section>

      <p v-else class="empty">No se encontraron personajes que coincidan.</p>
    </main>
  `
};

createApp(App).mount('#app');
