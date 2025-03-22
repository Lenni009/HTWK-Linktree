<script setup lang="ts">
import CardList from '../src/components/CardList.vue';
import fsrbau from '../src/data/de/general/fsrbau';
</script>

# FSR Bauwesen

Webseiten des Fachschaftsrats Bauwesen

<CardList :sites="fsrbau" />
