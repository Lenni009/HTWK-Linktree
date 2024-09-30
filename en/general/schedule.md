<script setup lang="ts">
import CardList from '../../src/components/CardList.vue';
import { schedule } from '../../src/data/en/general/schedule';
</script>

# Timetable

Timetables and semester plans.

<CardList :sites="schedule" />
