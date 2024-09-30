<script setup lang="ts">
import CardList from '../../src/components/CardList.vue';
import { software } from '../../src/data/en/general/software';
</script>

# Software

Students can get specific software for free.

<CardList :sites="software" />
