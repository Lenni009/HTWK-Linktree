<script setup lang="ts">
import CardList from '../../src/components/CardList.vue';
import { websites } from '../../src/data/en/general/websites';
</script>

# Websites

Websites that are relevant for all students of the HTWK Leipzig.

Login is done with your name abbreviation and the HTWK password.

<CardList :sites="websites" />
