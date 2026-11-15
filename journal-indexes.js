// Journal-level classifications. Quartile years refer to JIF data, not to the article's publication year.
const journalIndexRecords = [
  {
    names: ["Current Issues in Tourism"],
    label: "SSCI Q1",
    detail: "2025 JIF, Hospitality, Leisure, Sport & Tourism",
    source: "https://www.tandfonline.com/action/journalInformation?journalCode=rcit20"
  },
  {
    names: ["SAGE Open"],
    label: "SSCI Q1",
    detail: "2025 JIF, Social Sciences, Interdisciplinary",
    source: "https://akaturk.com/journals/21100255401?lang=en"
  },
  {
    names: ["Safety and Health at Work"],
    label: "SSCI / SCIE · Q2",
    detail: "2025 JIF, Public, Environmental & Occupational Health",
    source: "https://www.akaturk.com/journals/21100242826?lang=en"
  },
  {
    names: ["Labor History"],
    label: "SSCI / AHCI · JCR Q1",
    detail: "Best JIF quartile (2025), History. Also indexed in SSCI.",
    source: "https://www.peeref.com/journals/15220/labor-history"
  },
  {
    names: ["WORK", "WORK: A Journal of Prevention, Assessment & Rehabilitation"],
    label: "SSCI / SCIE · Q3",
    detail: "2025 JIF, Public, Environmental & Occupational Health",
    source: "https://www.peeref.com/journals/11733/work-a-journal-of-prevention-assessment-rehabilitation"
  },
  {
    names: ["European Journal of Information Systems"],
    label: "SSCI / SCIE · Q1",
    detail: "Best JIF quartile (2025)",
    source: "https://akaturk.com/journals/15074?lang=tr"
  },
  {
    names: ["Ege Akademik Bakış", "Ege Academic Review", "Ege Akademik Bakis (Ege Academic Review)"],
    label: "ESCI Q4 · TR Dizin",
    detail: "2024 JIF, Economics. Also listed in TR Dizin.",
    source: "https://uefiscdi.gov.ro/resource-865584-JCR_2024.iunie2025.pdf"
  },
  {
    names: ["Istanbul Business Research"],
    label: "ESCI Q4 · TR Dizin",
    detail: "2024 JIF, Business, Finance. Also listed in TR Dizin.",
    source: "https://uefiscdi.gov.ro/resource-865584-JCR_2024.iunie2025.pdf"
  },
  {
    names: ["Ankara Hacı Bayram Veli Üniversitesi İktisadi ve İdari Bilimler Fakültesi Dergisi"],
    label: "TR Dizin",
    source: "https://search.trdizin.gov.tr/tr/dergi/detay/2302"
  },
  {
    names: ["Yönetim ve Çalışma", "Yönetim ve Çalışma Dergisi", "Journal of Management and Labour"],
    label: "TR Dizin",
    source: "https://www.yonetimvecalisma.org/index.php?content=1%3B5"
  },
  {
    names: ["Gençlik Araştırmaları Dergisi"],
    label: "TR Dizin",
    source: "https://search.trdizin.gov.tr/tr/dergi/detay/1132"
  },
  {
    names: ["Üçüncü Sektör Sosyal Ekonomi Dergisi", "Üçüncü Sektör Sosyal Ekonomi"],
    label: "TR Dizin",
    source: "https://search.trdizin.gov.tr/tr/dergi/detay/783"
  },
  {
    names: ["İş Güç Endüstri İlişkileri ve İnsan Kaynakları Dergisi", "İŞGÜÇ Endüstri İlişkileri ve İnsan Kaynakları Dergisi"],
    label: "TR Dizin",
    detail: "Coverage for the 2018 record, as listed by Hacettepe University; coverage has since changed.",
    source: "https://avesis.hacettepe.edu.tr/volkani/yayinlar"
  },
  {
    names: ["Sosyal Güvenlik Dergisi", "Journal of Social Security/SGD-Sosyal Güvenlik Dergisi"],
    label: "TR Dizin",
    source: "https://search.trdizin.gov.tr/tr/dergi/detay/839"
  },
  {
    names: ["Hak İş Uluslararası Emek ve Toplum Dergisi"],
    label: "Peer-reviewed",
    detail: "Hacettepe University lists the 2016 article as peer-reviewed; TR Dizin coverage for that article has not been verified.",
    source: "https://avesis.hacettepe.edu.tr/volkani/yayinlar"
  },
  {
    names: ["Çimento İşveren Dergisi", "Çimento İşveren Dergisi, Kasım", "Çimento İşveren Dergisi, Kasım 2010"],
    label: "Peer-reviewed",
    detail: "Hacettepe University lists the 2010 article as peer-reviewed; an index has not been verified for this record.",
    source: "https://avesis.hacettepe.edu.tr/volkani/yayinlar"
  },
  {
    names: ["Gazi Üniversitesi İktisadi ve İdari Bilimler Fakültesi Dergisi"],
    label: "TR Dizin",
    source: "https://search.trdizin.gov.tr/tr/dergi/detay/534"
  }
];

function normalizeJournalName(name) {
  return name.toLowerCase().replace(/ı/g, "i").normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "").replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ").trim();
}

const journalIndexes = new Map(journalIndexRecords.flatMap(record =>
  record.names.map(name => [normalizeJournalName(name), record])
));

function addJournalIndexLabels(root) {
  for (const name of root.querySelectorAll("[data-journal-name]")) {
    if (name.nextElementSibling?.classList.contains("journal-index-label")) continue;
    const record = journalIndexes.get(normalizeJournalName(name.textContent));
    if (!record) continue;

    const link = document.createElement("a");
    link.className = "journal-index-label";
    link.href = record.source;
    link.textContent = record.label;
    link.title = record.detail || ("Indexing source for " + name.textContent.trim());
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    name.after(link);
  }
}

document.addEventListener("DOMContentLoaded", () => addJournalIndexLabels(document));
