<script setup lang="ts">
import CardList from '../../src/components/CardList.vue';
import { socialMedia } from '../../src/data/en/general/social';
</script>

# Social Media

Official and unofficial social media accounts of the HTWK.

If necessary, the login is done via the specific platform's system, independent of the HTWK login.

<CardList :sites="socialMedia" />
