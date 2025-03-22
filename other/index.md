<script setup lang="ts">
import CardList from '../src/components/CardList.vue';
import cs from '../src/data/de/studies/cs';
</script>

# Studiengangs-spezifische Webseiten

Falls dein Studiengang nicht gelistet ist oder du in deinem Studiengang etwas nutzt, das hier nicht gelistet ist, sagt bitte Bescheid: [HTWK Linktree neue Seite](https://forms.gle/YP2f5McjCNdSzZED6)

<!-- ## Studiengänge

- (\*-)[Informatik](./cs) -->

## Informatik

Diese Seiten gelten auch für andere Informatikstudiengänge, z. B. Medieninformatik.

<CardList :sites="cs" />
