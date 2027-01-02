"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import '@/utils/articleLayout.css';
import AiLabel, { aiLabelId } from '@/components/AiLabel';

interface Author {
    name: string;
    image: string;
}

interface PostWithAuthor {
    slug: string;
    title: string;
    excerpt: string;
    date: string;
    image: string;
    aiImage: boolean;
    tags: string[];
    cluster: string;
    author: Author | null;
}

interface ClusterInfo {
    id: string;
    label: string;
    count: number;
}

interface BlogGridProps {
    posts: PostWithAuthor[];
    clusters: ClusterInfo[];
}

const cardHovers: Record<string, string> = {
    "/images/blog/administratie-dakdekker-uren-besparen.jpg": "/images/blog/administratie-dakdekker-uren-besparen-2.jpg",
    "/images/blog/afspraak-herinneringen-dakdekker-planning.jpg": "/images/blog/afspraak-herinneringen-dakdekker-planning-2.jpg",
    "/images/blog/afspraakherinnering-dakdekker-whatsapp-sms-email.jpg": "/images/blog/afspraakherinnering-dakdekker-whatsapp-sms-email-2.jpg",
    "/images/blog/ai-offerte-werk-dakdekker-chatgpt-claude-gemini-vergelijking-tools-uitleg.jpg": "/images/blog/ai-offerte-werk-dakdekker-chatgpt-claude-gemini-vergelijking-tools-uitleg-2.jpg",
    "/images/blog/ai-routing-spoed-standaard-dakdekker.jpg": "/images/blog/ai-routing-spoed-standaard-dakdekker-2.jpg",
    "/images/blog/ai-telefonist-dakdekker-welke-gesprekken.jpg": "/images/blog/ai-telefonist-dakdekker-welke-gesprekken-2.jpg",
    "/images/blog/ai-telefonist-prijsvraag-per-m2-dakdekker.jpg": "/images/blog/ai-telefonist-prijsvraag-per-m2-dakdekker-2.jpg",
    "/images/blog/ai-telefoniste-voor-dakdekkers.jpg": "/images/blog/ai-telefoniste-voor-dakdekkers-2.jpg",
    "/images/blog/ai-telefoniste-voor-dakdekkers.png": "/images/blog/ai-telefoniste-voor-dakdekkers-2.jpg",
    "/images/blog/asbestdak-verwijderen-dakdekker-specialisme.jpg": "/images/blog/asbestdak-verwijderen-dakdekker-specialisme-2.jpg",
    "/images/blog/bedrijfssoftware-migreren-dakdekker.jpg": "/images/blog/bedrijfssoftware-migreren-dakdekker-2.jpg",
    "/images/blog/bereikbaarheid-dakdekker.png": "/images/blog/bereikbaarheid-dakdekker-2.jpg",
    "/images/blog/beste-software-voor-dakdekkers-2026.png": "/images/blog/beste-software-voor-dakdekkers-2026-2.jpg",
    "/images/blog/bestelbus-branding-dakdekkers-lokale-herkenbaarheid.jpg": "/images/blog/bestelbus-branding-dakdekkers-lokale-herkenbaarheid-2.jpg",
    "/images/blog/betaalde-dakinspectie-dakdekker-kosten.jpg": "/images/blog/betaalde-dakinspectie-dakdekker-kosten-2.jpg",
    "/images/blog/boeidelen-vervangen-omzet-dakdekker.jpg": "/images/blog/boeidelen-vervangen-omzet-dakdekker-2.jpg",
    "/images/blog/chatbot-dakinspectie-afspraak-online-inplannen.jpg": "/images/blog/chatbot-dakinspectie-afspraak-online-inplannen-2.jpg",
    "/images/blog/chatbot-functies-dakdekker.jpg": "/images/blog/chatbot-functies-dakdekker-2.jpg",
    "/images/blog/chatbot-of-faq-pagina-dakdekker-spoed.jpg": "/images/blog/chatbot-of-faq-pagina-dakdekker-spoed-2.jpg",
    "/images/blog/chatbot-trainen-dakdekker-data-4-manieren.jpg": "/images/blog/chatbot-trainen-dakdekker-data-4-manieren-2.jpg",
    "/images/blog/concurrenten-benchmarken-dakdekker-6-datapunten.jpg": "/images/blog/concurrenten-benchmarken-dakdekker-6-datapunten-2.jpg",
    "/images/blog/concurrentieanalyse-dakdekker-meer-opdrachten.jpg": "/images/blog/concurrentieanalyse-dakdekker-meer-opdrachten-2.jpg",
    "/images/blog/concurreren-met-dakdekker-die-zwart-werkt.jpg": "/images/blog/concurreren-met-dakdekker-die-zwart-werkt-2.jpg",
    "/images/blog/crm-dakdekker-klantgegevens-herhaalopdrachten.jpg": "/images/blog/crm-dakdekker-klantgegevens-herhaalopdrachten-2.jpg",
    "/images/blog/crm-implementatie-dakdekker-5-dagen.jpg": "/images/blog/crm-implementatie-dakdekker-5-dagen-2.jpg",
    "/images/blog/cross-sell-mailflow-dakdekker.jpg": "/images/blog/cross-sell-mailflow-dakdekker-2.jpg",
    "/images/blog/dakdekker-afspraakbevestiging-automatiseren.jpg": "/images/blog/dakdekker-afspraakbevestiging-automatiseren-2.jpg",
    "/images/blog/dakdekker-ai-vs-personeel.png": "/images/blog/dakdekker-ai-vs-personeel-2.jpg",
    "/images/blog/dakdekker-google-maps-ranking-factoren.jpg": "/images/blog/dakdekker-google-maps-ranking-factoren-2.jpg",
    "/images/blog/dakdekker-keurmerk-welke-levert-klussen-op.jpg": "/images/blog/dakdekker-keurmerk-welke-levert-klussen-op-2.jpg",
    "/images/blog/dakdekker-klant-terugbellen-6-maanden.jpg": "/images/blog/dakdekker-klant-terugbellen-6-maanden-2.jpg",
    "/images/blog/dakdekker-leads-genereren-buiten-google.png": "/images/blog/dakdekker-leads-genereren-buiten-google-2.jpg",
    "/images/blog/dakdekker-leads-kopen-of-zelf-genereren.jpg": "/images/blog/dakdekker-leads-kopen-of-zelf-genereren-2.jpg",
    "/images/blog/dakdekker-marketingbudget-kosten-per-opdracht.jpg": "/images/blog/dakdekker-marketingbudget-kosten-per-opdracht-2.jpg",
    "/images/blog/dakdekker-online-leads-genereren.jpg": "/images/blog/dakdekker-online-leads-genereren-2.jpg",
    "/images/blog/dakdekker-prijzen-op-website-zetten.png": "/images/blog/dakdekker-prijzen-op-website-zetten-2.jpg",
    "/images/blog/dakdekker-spoedklussen-opvangen-zonder-24-7-zelf.jpg": "/images/blog/dakdekker-spoedklussen-opvangen-zonder-24-7-zelf-2.jpg",
    "/images/blog/dakdekker-vindbaar-chatgpt-ai-zoekmachines.jpg": "/images/blog/dakdekker-vindbaar-chatgpt-ai-zoekmachines-2.jpg",
    "/images/blog/dakdekker-website-conversie-meer-aanvragen.png": "/images/blog/dakdekker-website-conversie-meer-aanvragen-2.jpg",
    "/images/blog/dakdekker-website-diy-bureau-of-ai.jpg": "/images/blog/dakdekker-website-diy-bureau-of-ai-2.jpg",
    "/images/blog/dakdekkers-werven-via-social-media.jpg": "/images/blog/dakdekkers-werven-via-social-media-2.jpg",
    "/images/blog/dakdekkersbedrijf-automatiseren.jpg": "/images/blog/dakdekkersbedrijf-automatiseren-2.jpg",
    "/images/blog/dakdekkersbedrijf-starten-gevonden-worden-vanaf-dag-1.jpg": "/images/blog/dakdekkersbedrijf-starten-gevonden-worden-vanaf-dag-1-2.jpg",
    "/images/blog/dakdekkerswebsite-offerte-machine.jpg": "/images/blog/dakdekkerswebsite-offerte-machine-2.jpg",
    "/images/blog/dakinspectie-zoekcluster-dakdekker-paginas.jpg": "/images/blog/dakinspectie-zoekcluster-dakdekker-paginas-2.jpg",
    "/images/blog/dakraam-plaatsen-dakdekker-specialisme-marges.jpg": "/images/blog/dakraam-plaatsen-dakdekker-specialisme-marges-2.jpg",
    "/images/blog/drone-dakdekkers-vakmensen.jpg": "/images/blog/drone-dakdekkers-vakmensen-2.jpg",
    "/images/blog/elite-dakdekker-app.png": "/images/blog/elite-dakdekker-app-2.jpg",
    "/images/blog/email-marketing-dakdekker-inspectie.jpg": "/images/blog/email-marketing-dakdekker-inspectie-2.jpg",
    "/images/blog/email-marketing-dakdekker-inspectie.png": "/images/blog/email-marketing-dakdekker-inspectie-2.jpg",
    "/images/blog/erkende-dakdekker-vertrouwen-keurmerken-bouwen.jpg": "/images/blog/erkende-dakdekker-vertrouwen-keurmerken-bouwen-2.jpg",
    "/images/blog/facebook-ads-dakdekker-klein-budget-kleine-regio.jpg": "/images/blog/facebook-ads-dakdekker-klein-budget-kleine-regio-2.jpg",
    "/images/blog/foto-portfolio-dakdekker-privacy-zichtbaarheid-2026.jpg": "/images/blog/foto-portfolio-dakdekker-privacy-zichtbaarheid-2026-2.jpg",
    "/images/blog/garantie-tracker-dakdekker-zonder-excel.jpg": "/images/blog/garantie-tracker-dakdekker-zonder-excel-2.jpg",
    "/images/blog/gemiste-oproepen-dakdekker-opdrachten.jpg": "/images/blog/gemiste-oproepen-dakdekker-opdrachten-2.jpg",
    "/images/blog/google-bedrijfsprofiel-dakdekker.png": "/images/blog/google-bedrijfsprofiel-dakdekker-2.jpg",
    "/images/blog/google-bedrijfsprofiel-posts-dakdekker-weekplanning.jpg": "/images/blog/google-bedrijfsprofiel-posts-dakdekker-weekplanning-2.jpg",
    "/images/blog/google-bedrijfsprofiel-qa-dakdekker-vragen-klanten.jpg": "/images/blog/google-bedrijfsprofiel-qa-dakdekker-vragen-klanten-2.jpg",
    "/images/blog/google-bedrijfsprofiel-services-dakdekker.jpg": "/images/blog/google-bedrijfsprofiel-services-dakdekker-2.jpg",
    "/images/blog/google-mijn-bedrijf-dakdekker-profiel.jpg": "/images/blog/google-mijn-bedrijf-dakdekker-profiel-2.jpg",
    "/images/blog/google-profiel-fotos-dakdekker.jpg": "/images/blog/google-profiel-fotos-dakdekker-2.jpg",
    "/images/blog/hoe-ai-dakdekkers-helpt-planning-klantenwerving.png": "/images/blog/hoe-ai-dakdekkers-helpt-planning-klantenwerving-2.jpg",
    "/images/blog/hoe-ai-dakdekkers-helpt.jpg": "/images/blog/hoe-ai-dakdekkers-helpt-2.jpg",
    "/images/blog/hoe-ai-dakdekkers-helpt.png": "/images/blog/hoe-ai-dakdekkers-helpt-2.jpg",
    "/images/blog/hoe-dakdekkers-meer-opdrachten-binnenhalen.png": "/images/blog/hoe-dakdekkers-meer-opdrachten-binnenhalen-2.jpg",
    "/images/blog/instagram-contentkalender-dakdekkers.jpg": "/images/blog/instagram-contentkalender-dakdekkers-2.jpg",
    "/images/blog/instagram-reels-dakdekkers-formats.jpg": "/images/blog/instagram-reels-dakdekkers-formats-2.jpg",
    "/images/blog/klant-onderweg-bericht-automatiseren-dakdekker.jpg": "/images/blog/klant-onderweg-bericht-automatiseren-dakdekker-2.jpg",
    "/images/blog/klantbehoud-dakdekker-vaste-opdrachtgevers.png": "/images/blog/klantbehoud-dakdekker-vaste-opdrachtgevers-2.jpg",
    "/images/blog/klantcommunicatie-dakdekker-vertrouwen.png": "/images/blog/klantcommunicatie-dakdekker-vertrouwen-2.jpg",
    "/images/blog/klantflow-dakdekker-aanvraag-tot-review.jpg": "/images/blog/klantflow-dakdekker-aanvraag-tot-review-2.jpg",
    "/images/blog/klantgoedkeuring-voor-na-fotos-dakdekker.jpg": "/images/blog/klantgoedkeuring-voor-na-fotos-dakdekker-2.jpg",
    "/images/blog/klusfotos-van-het-dak-social-media-dakdekker.jpg": "/images/blog/klusfotos-van-het-dak-social-media-dakdekker-2.jpg",
    "/images/blog/lead-opvolging-dakdekker-geen-klus-missen.jpg": "/images/blog/lead-opvolging-dakdekker-geen-klus-missen-2.jpg",
    "/images/blog/linkedin-dakdekker-zakelijk-vve-vastgoed.jpg": "/images/blog/linkedin-dakdekker-zakelijk-vve-vastgoed-2.jpg",
    "/images/blog/live-chat-of-ai-chatbot-dakdekker-website.jpg": "/images/blog/live-chat-of-ai-chatbot-dakdekker-website-2.jpg",
    "/images/blog/lokale-seo-dakdekker-meer-klussen.jpg": "/images/blog/lokale-seo-dakdekker-meer-klussen-2.jpg",
    "/images/blog/lokale-vindbaarheid-dakdekker-google.jpg": "/images/blog/lokale-vindbaarheid-dakdekker-google-2.jpg",
    "/images/blog/meer-google-reviews-als-dakdekker.png": "/images/blog/meer-google-reviews-als-dakdekker-2.jpg",
    "/images/blog/meertalige-ai-telefonist-dakdekker.jpg": "/images/blog/meertalige-ai-telefonist-dakdekker-2.jpg",
    "/images/blog/mond-tot-mondreclame-dakdekker.png": "/images/blog/mond-tot-mondreclame-dakdekker-2.jpg",
    "/images/blog/negatieve-reviews-dakdekker-omgaan.jpg": "/images/blog/negatieve-reviews-dakdekker-omgaan-2.jpg",
    "/images/blog/no-show-kosten-dakdekker-gemiste-afspraak.jpg": "/images/blog/no-show-kosten-dakdekker-gemiste-afspraak-2.jpg",
    "/images/blog/no-shows-dakdekker-voorkomen.jpg": "/images/blog/no-shows-dakdekker-voorkomen-2.jpg",
    "/images/blog/no-shows-voorkomen-dakdekker.jpg": "/images/blog/no-shows-voorkomen-dakdekker-2.jpg",
    "/images/blog/offerte-opvolgen-dakdekker-meer-opdrachten.jpg": "/images/blog/offerte-opvolgen-dakdekker-meer-opdrachten-2.jpg",
    "/images/blog/offerte-template-dakdekker-7-onderdelen.jpg": "/images/blog/offerte-template-dakdekker-7-onderdelen-2.jpg",
    "/images/blog/offertes-dakdekker-sneller-reageren.png": "/images/blog/offertes-dakdekker-sneller-reageren-2.jpg",
    "/images/blog/onafhankelijke-dakinspectie-dakdekker-huizenkopers.jpg": "/images/blog/onafhankelijke-dakinspectie-dakdekker-huizenkopers-2.jpg",
    "/images/blog/onderhoudscontract-automatiseren-dakdekker-whatsapp-flow.jpg": "/images/blog/onderhoudscontract-automatiseren-dakdekker-whatsapp-flow-2.jpg",
    "/images/blog/onderhoudscontract-dakdekker-vaste-maandinkomsten.jpg": "/images/blog/onderhoudscontract-dakdekker-vaste-maandinkomsten-2.jpg",
    "/images/blog/onderhoudscycli-per-adres-crm-dakdekker.jpg": "/images/blog/onderhoudscycli-per-adres-crm-dakdekker-2.jpg",
    "/images/blog/online-reputatie-dakdekker.png": "/images/blog/online-reputatie-dakdekker-2.jpg",
    "/images/blog/personal-branding-dakdekker-lokaal-merk.jpg": "/images/blog/personal-branding-dakdekker-lokaal-merk-2.jpg",
    "/images/blog/prijzen-communiceren-dakdekker.jpg": "/images/blog/prijzen-communiceren-dakdekker-2.jpg",
    "/images/blog/review-hardware-dakdekker-nfc-qr-of-bordje.jpg": "/images/blog/review-hardware-dakdekker-nfc-qr-of-bordje-2.jpg",
    "/images/blog/review-respons-automatiseren-ai-dakdekker.jpg": "/images/blog/review-respons-automatiseren-ai-dakdekker-2.jpg",
    "/images/blog/review-strategie-dakdekker.jpg": "/images/blog/review-strategie-dakdekker-2.jpg",
    "/images/blog/review-vragen-timing-dakdekker.jpg": "/images/blog/review-vragen-timing-dakdekker-2.jpg",
    "/images/blog/reviews-hergebruiken-dakdekker-website-offerte-social.jpg": "/images/blog/reviews-hergebruiken-dakdekker-website-offerte-social-2.jpg",
    "/images/blog/reviews-verzamelen-dakdekker.jpg": "/images/blog/reviews-verzamelen-dakdekker-2.jpg",
    "/images/blog/reviews-vve-vastgoedbeheerder-dakdekker.jpg": "/images/blog/reviews-vve-vastgoedbeheerder-dakdekker-2.jpg",
    "/images/blog/samenwerken-als-dakdekker-partners.png": "/images/blog/samenwerken-als-dakdekker-partners-2.jpg",
    "/images/blog/schema-markup-dakdekker-spoeduren-werkgebied.jpg": "/images/blog/schema-markup-dakdekker-spoeduren-werkgebied-2.jpg",
    "/images/blog/sedumdak-en-zonnedak-lead-niche-voor-dakdekkers.jpg": "/images/blog/sedumdak-en-zonnedak-lead-niche-voor-dakdekkers-2.jpg",
    "/images/blog/seizoensgebonden-lead-opvolging-dakdekker.jpg": "/images/blog/seizoensgebonden-lead-opvolging-dakdekker-2.jpg",
    "/images/blog/social-media-dakdekkers-projecten.png": "/images/blog/social-media-dakdekkers-projecten-2.jpg",
    "/images/blog/software-stack-dakdekker-7-categorieen.jpg": "/images/blog/software-stack-dakdekker-7-categorieen-2.jpg",
    "/images/blog/specialiseren-dakdekker.png": "/images/blog/specialiseren-dakdekker-2.jpg",
    "/images/blog/spoedtarief-automatiseren-dakdekker-storm-oproepen.jpg": "/images/blog/spoedtarief-automatiseren-dakdekker-storm-oproepen-2.jpg",
    "/images/blog/stadspaginas-dakdekker-zonder-duplicate-content.jpg": "/images/blog/stadspaginas-dakdekker-zonder-duplicate-content-2.jpg",
    "/images/blog/stormschade-dakdekker-sneller-reageren.png": "/images/blog/stormschade-dakdekker-sneller-reageren-2.jpg",
    "/images/blog/stormschade-leads-opvolgen-dakdekker-5-minuten-automation-lead-opvolging.jpg": "/images/blog/stormschade-leads-opvolgen-dakdekker-5-minuten-automation-lead-opvolging-2.jpg",
    "/images/blog/tiktok-dakdekkers-voor-na-videos.jpg": "/images/blog/tiktok-dakdekkers-voor-na-videos-2.jpg",
    "/images/blog/verduurzamings-omzet-dakdekker-3-in-1-dakaanbod-bundeling-verduurzaming.jpg": "/images/blog/verduurzamings-omzet-dakdekker-3-in-1-dakaanbod-bundeling-verduurzaming-2.jpg",
    "/images/blog/verzekeringswerk-binnenhalen-dakdekker-tussenpersonen.jpg": "/images/blog/verzekeringswerk-binnenhalen-dakdekker-tussenpersonen-2.jpg",
    "/images/blog/voice-ai-hybride-call-center-dakdekker-stormpieken.jpg": "/images/blog/voice-ai-hybride-call-center-dakdekker-stormpieken-2.jpg",
    "/images/blog/voice-ai-trainen-dakdekker-welke-data.jpg": "/images/blog/voice-ai-trainen-dakdekker-welke-data-2.jpg",
    "/images/blog/voice-ai-vs-voicemail-dakdekker.jpg": "/images/blog/voice-ai-vs-voicemail-dakdekker-2.jpg",
    "/images/blog/voor-na-fotos-dakdekker-website-conversie.jpg": "/images/blog/voor-na-fotos-dakdekker-website-conversie-2.jpg",
    "/images/blog/vve-aanvraag-herkennen-chatbot-dakdekker.jpg": "/images/blog/vve-aanvraag-herkennen-chatbot-dakdekker-2.jpg",
    "/images/blog/vve-pagina-dakdekker-website-dakinspectie.jpg": "/images/blog/vve-pagina-dakdekker-website-dakinspectie-2.jpg",
    "/images/blog/weer-annulering-dakdekker-planning.jpg": "/images/blog/weer-annulering-dakdekker-planning-2.jpg",
    "/images/blog/welkom-mailflow-dakdekker-herhaalwerk.jpg": "/images/blog/welkom-mailflow-dakdekker-herhaalwerk-2.jpg",
    "/images/blog/werkbon-op-het-dak-tablet-garantie-rapport-dakdekker.jpg": "/images/blog/werkbon-op-het-dak-tablet-garantie-rapport-dakdekker-2.jpg",
    "/images/blog/werken-bij-pagina-dakdekker-personeel-aantrekken.jpg": "/images/blog/werken-bij-pagina-dakdekker-personeel-aantrekken-2.jpg",
    "/images/blog/werkspot-alternatief-dakdekker.jpg": "/images/blog/werkspot-alternatief-dakdekker-2.jpg",
    "/images/blog/werkspot-vs-dakdekkerai-wat-levert-meer-op.png": "/images/blog/werkspot-vs-dakdekkerai-wat-levert-meer-op-2.jpg",
    "/images/blog/whatsapp-afspraakherinnering-dakdekker.jpg": "/images/blog/whatsapp-afspraakherinnering-dakdekker-2.jpg",
    "/images/blog/whatsapp-chatbot-dakdekker-storm-lekkage.jpg": "/images/blog/whatsapp-chatbot-dakdekker-storm-lekkage-2.jpg",
    "/images/blog/whatsapp-flow-doorverwijzingen-na-dakopdracht-dakdekker.jpg": "/images/blog/whatsapp-flow-doorverwijzingen-na-dakopdracht-dakdekker-2.jpg",
    "/images/blog/workflow-dakdekker-meerdere-monteurs.jpg": "/images/blog/workflow-dakdekker-meerdere-monteurs-2.jpg",
    "/images/blog/zzp-dakdekker-administratie-btw-boekhouden-2026.jpg": "/images/blog/zzp-dakdekker-administratie-btw-boekhouden-2026-2.jpg"
};

function getSupportImage(heroImage: string): string {
    return cardHovers[heroImage] || "";
}

export default function BlogGrid({ posts, clusters }: BlogGridProps) {
    const [activeCluster, setActiveCluster] = useState<string>("all");

    const filteredPosts = useMemo(() => {
        if (activeCluster === "all") return posts;
        return posts.filter((post) => post.cluster === activeCluster);
    }, [posts, activeCluster]);

    return (
        <>
            {/* Filter buttons */}
            <div className="flex flex-wrap gap-2 justify-center mb-10">
                <button
                    onClick={() => setActiveCluster("all")}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                        activeCluster === "all"
                            ? "bg-[var(--secondary)] text-white shadow-md"
                            : "bg-[var(--secondary)]/10 text-[var(--foreground-accent)] hover:bg-[var(--secondary)]/20"
                    }`}
                >
                    Alles ({posts.length})
                </button>
                {clusters.map((cluster) => (
                    <button
                        key={cluster.id}
                        onClick={() => setActiveCluster(cluster.id)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                            activeCluster === cluster.id
                                ? "bg-[var(--secondary)] text-white shadow-md"
                                : "bg-[var(--secondary)]/10 text-[var(--foreground-accent)] hover:bg-[var(--secondary)]/20"
                        }`}
                    >
                        {cluster.label} ({cluster.count})
                    </button>
                ))}
            </div>

            {/* Post grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map((post) => (
                    <div
                        key={post.slug}
                        className="group flex flex-col h-full border border-[var(--card-border)] bg-[var(--card-background)] rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                    >
                        <Link
                            href={`/blog/${post.slug}`}
                            className="blog-card-img relative w-full overflow-hidden"
                        >
                            <Image
                                src={post.image} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                                alt={post.title}
                                aria-describedby={post.aiImage ? aiLabelId(post.image) : undefined}
                                fill
                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            {getSupportImage(post.image) && (
                                <img
                                    src={getSupportImage(post.image)}
                                    alt={post.title}
                                    aria-describedby={post.aiImage ? aiLabelId(post.image) : undefined}
                                    loading="lazy"
                                    className="absolute inset-0 z-10 w-full h-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                                />
                            )}
                            {post.aiImage && <AiLabel id={aiLabelId(post.image)} />}
                        </Link>
                        <div className="flex flex-col flex-grow p-6">
                            <div className="flex gap-2 mb-3 flex-wrap">
                                {post.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="text-xs font-semibold text-[var(--secondary)] bg-[var(--secondary)]/10 px-2 py-1 rounded-full"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <Link href={`/blog/${post.slug}`}>
                                <h2 className="text-xl font-bold mb-3 text-[var(--foreground)] group-hover:text-[var(--secondary)] transition-colors line-clamp-2">
                                    {post.title}
                                </h2>
                            </Link>
                            <p className="text-[var(--foreground-accent)] text-sm mb-4 line-clamp-3">
                                {post.excerpt}
                            </p>
                            <div className="mt-auto flex items-center justify-between text-xs text-[var(--foreground-accent)]">
                                <span>
                                    {new Date(post.date).toLocaleDateString("nl-NL", { timeZone: "Europe/Amsterdam",
                                        year: "numeric",
                                        month: "long",
                                        day: "numeric",
                                    })}
                                </span>
                                {post.author && (
                                    <div className="flex items-center gap-2">
                                        <Image
                                            src={post.author.image}
                                            alt={post.author.name}
                                            width={24}
                                            height={24}
                                            className="rounded-full"
                                        />
                                        <span>{post.author.name}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filteredPosts.length === 0 && (
                <p className="text-center text-[var(--foreground-accent)] py-12">
                    Geen artikelen gevonden in deze categorie.
                </p>
            )}
        </>
    );
}
