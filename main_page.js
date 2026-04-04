const app = Vue.createApp({
    template: `
<div class="main-page">
    <h1>TTR-Rechner</h1>
    <p>Willkommen zum TTR-Rechner! Hier kannst du deine TTR-Punkte berechnen und deine Fortschritte verfolgen.</p>
`,
    data() {
        const jetzt = new Date();

        return {
            aktuelleUhrzeit: new Date().toLocaleTimeString(),
            aktuellesDatum: jetzt.toLocaleDateString()
        }
    },
    methods: {},
    computed: {},
    mounted() {}
});

app.mount('#app');