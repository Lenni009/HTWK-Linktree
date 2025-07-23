<script setup lang="ts">
import CardList from '../src/components/CardList.vue';
import ssv from '../src/data/de/general/ssv';
</script>

# Studentische Selbstverwaltung

Webseiten der studentischen Selbstverwaltung (SSV) der HTKW.

Die studentische Selbstverwaltung umfasst die folgenden Gremien:

- StudierendenRat (StuRa)
- Fachschaftsrat Architektur & Sozialwissenschaften (FSR AS)
- Fachschaftsrat Bauwesen (FSR Bau)
- Fachschaftsrat Digitale Transformation (FSR DIT)
- Fachschaftsrat Informatik & Medien (FSR IM)
- Fachschaftsrat Ingenieurwissenschaften (FSR ING)
- Fachschaftsrat Wirtschaftswissenschaft & Wirtschaftsingenieurwesen (FSR WW)

<CardList :sites="ssv" />
