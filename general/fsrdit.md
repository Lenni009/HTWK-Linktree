<script setup lang="ts">
import CardList from '../src/components/CardList.vue';
import fsrdit from '../src/data/de/general/fsrdit';
</script>

# FSR Digitale Transformation

Webseiten des Fachschaftsrats Digitale Transformation

<CardList :sites="fsrdit" />
