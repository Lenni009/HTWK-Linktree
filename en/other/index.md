<script setup lang="ts">
import Website from '../../src/components/Website.vue';
import { cs } from '../../src/data/en/studies/cs';
</script>

# Study Course Specific Websites

This website was developed by a first-semester Media Informatics Bachelor student. I therefore have no idea about other degree programmes. If your degree programme is not listed or you use something in your degree programme that is not listed here, please let me know: [HTWK Linktree new page](https://forms.gle/YP2f5McjCNdSzZED6)

<!--## Study Courses

- (\*-)[Computer Science](./cs) -->

## Computer Science

These page are also valid for other computer science branches, for example media informatics.

<Website
  v-for="website in cs"
  :body="website.body"
  :header="website.header"
  :links="website.links"
/>
