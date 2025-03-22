<script setup lang="ts">
import CardList from '../src/components/CardList.vue';
import fsring from '../src/data/de/general/fsring';
</script>

# FSR Ingenieurwissenschaften

Webseiten des Fachschaftsrats Ingenieurwissenschaften

<CardList :sites="fsring" />
