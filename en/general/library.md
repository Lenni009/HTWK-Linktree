<script setup lang="ts">
import CardList from '../../src/components/CardList.vue';
import library from '../../src/data/en/general/library';
</script>

# Bibliothek

Websites related to the library.

<CardList :sites="library" />
