function FindProxyForURL(url, host) {

    if (
    dnsDomainIs(host, ".meta.com") ||
    dnsDomainIs(host, ".oculus.com") ||
    dnsDomainIs(host, ".facebook.com") ||
    dnsDomainIs(host, ".fbcdn.net") ||
    dnsDomainIs(host, ".instagram.com") ||
    dnsDomainIs(host, ".whatsapp.com")
) {  
        return "PROXY 192.168.1.1:1080; DIRECT";
    }

    if (
        isPlainHostName(host) ||
        shExpMatch(host, "192.168.*") ||
        shExpMatch(host, "10.*")
    ) {
        return "DIRECT";
    }

    // Всё остальное
    return "DIRECT";
}
