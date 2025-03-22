<script setup lang="ts">
import CardList from '../src/components/CardList.vue';
import library from '../src/data/de/general/library';
</script>

# Bibliothek

Webseiten mit Bezug zur Bibliothek.

<CardList :sites="library" />
