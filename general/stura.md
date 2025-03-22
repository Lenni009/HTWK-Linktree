<script setup lang="ts">
import CardList from '../src/components/CardList.vue';
import stura from '../src/data/de/general/stura';
</script>

# StudierendenRat

Webseiten des StudierendenRates (StuRa) der HTKW.

<CardList :sites="stura" />
