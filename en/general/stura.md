<script setup lang="ts">
import CardList from '../../src/components/CardList.vue';
import stura from '../../src/data/en/general/stura';
</script>

# Student Council

Websites of the Student Council (StuRa) of the HTKW.

<CardList :sites="stura" />
