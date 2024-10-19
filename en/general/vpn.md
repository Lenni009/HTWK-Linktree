<script setup lang="ts">
import CardList from '../../src/components/CardList.vue';
import vpn from '../../src/data/en/general/vpn';
</script>

# VPN

Some pages can only be accessed from within the university network or from outside via VPN.

Instructions for setting up the VPN connection:

- [Linux](https://itsz.htwk-leipzig.de/dienste/vpn-zugriff-auf-das-hochschulnetz/linux)
- [Windows](https://itsz.htwk-leipzig.de/dienste/vpn-zugriff-auf-das-hochschulnetz/windows-10)
- [MacOS](https://itsz.htwk-leipzig.de/dienste/vpn-zugriff-auf-das-hochschulnetz/macos-x)
- [Android/ChromeOS](https://itsz.htwk-leipzig.de/dienste/vpn-zugriff-auf-das-hochschulnetz/android-chromeos)
- [iOS](https://itsz.htwk-leipzig.de/dienste/vpn-zugriff-auf-das-hochschulnetz/ios)

<CardList :sites="vpn" />
