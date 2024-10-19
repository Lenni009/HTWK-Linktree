<script setup lang="ts">
import CardList from '../src/components/CardList.vue';
import vpn from '../src/data/de/general/vpn';
</script>

# VPN

Manche Seiten können nur von innerhalb des Hochschulnetzwerks, bzw. von außerhalb nur über VPN erreicht werden.

Anleitung zur Einrichtung der VPN Verbindung:

- [Linux](https://itsz.htwk-leipzig.de/dienste/vpn-zugriff-auf-das-hochschulnetz/linux)
- [Windows](https://itsz.htwk-leipzig.de/dienste/vpn-zugriff-auf-das-hochschulnetz/windows-10)
- [MacOS](https://itsz.htwk-leipzig.de/dienste/vpn-zugriff-auf-das-hochschulnetz/macos-x)
- [Android/ChromeOS](https://itsz.htwk-leipzig.de/dienste/vpn-zugriff-auf-das-hochschulnetz/android-chromeos)
- [iOS](https://itsz.htwk-leipzig.de/dienste/vpn-zugriff-auf-das-hochschulnetz/ios)

<CardList :sites="vpn" />
