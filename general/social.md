<script setup lang="ts">
import CardList from '../src/components/CardList.vue';
import { socialMedia } from '../src/data/de/general/social';
</script>

# Social Media

Offizielle und inoffizielle Social Media Accounts der HTWK.

Sofern erforderlich erfolgt der Login über das System der Plattform, unabhängig vom HTWK Login.

<CardList :sites="socialMedia" />
