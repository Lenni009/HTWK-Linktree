<script setup lang="ts">
import CardList from '../../src/components/CardList.vue';
import ssv from '../../src/data/en/general/ssv';
</script>

# Student Self-Administration

Websites of the student self-administration (SSV) of the HTKW.

The student self-administration includes the following boards:

- Student Council (StuRa)
- Fachschaftsrat Architektur & Sozialwissenschaften (FSR AS)
- Fachschaftsrat Bauwesen (FSR Bau)
- Fachschaftsrat Digitale Transformation (FSR DIT)
- Fachschaftsrat Informatik & Medien (FSR IM)
- Fachschaftsrat Ingenieurwissenschaften (FSR ING)
- Fachschaftsrat Wirtschaftswissenschaft & Wirtschaftsingenieurwesen (FSR WW)

<CardList :sites="ssv" />
