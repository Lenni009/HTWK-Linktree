<script setup lang="ts">
import Website from '../src/components/Website.vue';
import { cs } from '../src/data/de/studies/cs';
</script>

# Studiengang-spezifische Webseiten

Diese Webseite wurde von einem Erstsemester Medieninformatik Bachelor Studenten entwickelt. Ich habe dementsprechend keine Ahnung von anderen Studiengängen. Falls euer Studiengang nicht gelistet ist oder ihr in eurem Studiengang etwas nutzt, das hier nicht gelistet ist, lasst es mich bitte wissen: [HTWK Linktree neue Seite](https://forms.gle/YP2f5McjCNdSzZED6)

<!-- ## Studiengänge

- (\*-)[Informatik](./cs) -->

## Informatik

Diese Seiten gelten auch für andere Informatikstudiengänge, z. B. Medieninformatik.

<Website
  v-for="website in cs"
  :body="website.body"
  :header="website.header"
  :links="website.links"
/>
