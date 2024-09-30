<script setup lang="ts">
import CardList from '../src/components/CardList.vue';
import { groups } from '../src/data/de/general/groups';
</script>

# Hochschulgruppen

Webseiten für Gruppen, die sich außerhalb der Studienzeiten treffen.

<CardList :sites="groups" />
