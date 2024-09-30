<script setup lang="ts">
import CardList from '../../src/components/CardList.vue';
import { groups } from '../../src/data/en/general/groups';
</script>

# University Groups

Websites for groups that meet outside of study hours.

<CardList :sites="groups" />
