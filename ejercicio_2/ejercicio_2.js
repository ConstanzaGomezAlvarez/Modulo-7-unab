// ejercicio_2.js
const { createApp } = Vue;

const CharacterItem = {
  name: 'CharacterItem',
  props: {
    personaje: { type: Object, required: true },
    index: { type: Number, required: true }
  },
  template: `
    <li class="char-item">
      <div class="meta">
        <strong class="name">{{ personaje.nombre }}</strong>
        <span class="badge">#{{ personaje.id }}</span>
      </div>
      <p class="desc">{{ personaje.descripcion }}</p>
      <div class="actions">
        <button @click="$emit('remove', personaje.id)" class="btn btn-danger" aria-label="Eliminar personaje">Eliminar</button>
      </div>
    </li>
  `,
  created() {
    console.log(`[CharacterItem ${this.index}] created — ${this.personaje.nombre}`);
  },
  mounted() {
    console.log(`[CharacterItem ${this.index}] mounted`);
  },
  updated() {
    console.log(`[CharacterItem ${this.index}] updated`);
  },
  beforeUnmount() {
    console.log(`[CharacterItem ${this.index}] beforeUnmount`);
  },
  unmounted() {
    console.log(`[CharacterItem ${this.index}] unmounted`);
  }
};

const App = {
  name: 'App',
  components: { CharacterItem },
  data() {
    return {
      personajes: [
        { id: '1', nombre: 'pikachu', descripcion: 'El clásico roedor eléctrico.' },
        { id: '2', nombre: 'kakuna', descripcion: 'Capa dura; evolución próxima.' },
        { id: '3', nombre: 'beedrill', descripcion: 'Insecto volador con aguijones.' }
      ],
      nuevaNombre: '',
      nuevaDescripcion: '',
      nextId: 4
    };
  },
  methods: {
    agregar() {
      const nombre = this.nuevaNombre && this.nuevaNombre.trim();
      const descripcion = this.nuevaDescripcion && this.nuevaDescripcion.trim();
      if (!nombre) {
        alert('Ingresa un nombre para el personaje.');
        return;
      }
      this.personajes.push({
        id: String(this.nextId++),
        nombre,
        descripcion: descripcion || 'Sin descripción'
      });
      this.nuevaNombre = '';
      this.nuevaDescripcion = '';
    },
    eliminar(id) {
      this.personajes = this.personajes.filter(p => p.id !== id);
    }
  },
  created() {
    console.log('[App] created');
  },
  mounted() {
    console.log('[App] mounted — la aplicación está lista');
  },
  updated() {
    console.log('[App] updated — el estado cambió');
  },
  beforeUnmount() {
    console.log('[App] beforeUnmount');
  },
  unmounted() {
    console.log('[App] unmounted');
  },
  template: `
    <main class="app container">
      <header>
        <h1>Ejercicio 2: Ciclo de vida de componentes</h1>
        <p class="lead">Agrega o elimina personajes para ver cómo se disparan los hooks (abre la consola del navegador).</p>
      </header>

      <section class="form">
        <input v-model="nuevaNombre" placeholder="Nombre del personaje" />
        <input v-model="nuevaDescripcion" placeholder="Descripción (opcional)" />
        <button @click="agregar" class="btn">Agregar personaje</button>
      </section>

      <section>
        <h2>Personajes</h2>
        <ul class="list">
          <CharacterItem
            v-for="(p, idx) in personajes"
            :key="p.id"
            :personaje="p"
            :index="idx"
            @remove="eliminar"
          />
        </ul>
      </section>
    </main>
  `
};

createApp(App).mount('#app');
