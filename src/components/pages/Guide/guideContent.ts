import { Language } from '@/shared/i18n'

/**
 * The guide of the admin, written for someone who has never used it: what each
 * part is for, how to do the usual things step by step, and what to watch out
 * for. Short sentences, the names of the buttons as they are on the screen.
 */
export type GuideTask = { title: string; steps: string[] }
export type GuideSection = {
  id: string
  title: string
  what: string[]
  tasks?: GuideTask[]
  notes?: string[]
}

const sr: GuideSection[] = [
  {
    id: 'start',
    title: 'Prvi koraci',
    what: [
      'Admin je mjesto gdje se vodi cijela prodavnica: narudžbe, ponude, artikli, kupci, akcije i izgled sajta.',
      'Meni je lijevo. Klik na naziv otvara podstavke. Crveni broj pored stavke znači da ima nešto novo ili nešto treba uraditi.',
    ],
    tasks: [
      {
        title: 'Promijeniti jezik admina',
        steps: ['Gore desno klikni EN ili SR.', 'Cijeli admin, i ovo uputstvo, odmah promijene jezik.'],
      },
      {
        title: 'Sačuvati promjenu u Podešavanjima',
        steps: [
          'Promijeni šta treba.',
          'Klikni ljubičasto dugme Sačuvaj podešavanja (dolje desno).',
          'Sačekaj zelenu poruku. Tek tada je promjena sačuvana.',
        ],
      },
    ],
    notes: [
      'Ništa iz Podešavanja ne ide na sajt dok ne klikneš Sačuvaj podešavanja.',
      'Promjene iz admina (cijene, artikli, slike, meni) na sajtu se vide najkasnije za 5 minuta.',
      'Svaki zaposleni vidi samo dijelove admina koje mu je vlasnik dozvolio.',
    ],
  },
  {
    id: 'orders',
    title: 'Narudžbe',
    what: [
      'Narudžbe → Sve narudžbe su narudžbe fizičkih lica (ljudi). Narudžbe firmi su uvijek u Ponudama.',
      'Svaki red ima kružiće u koloni Status i padajući meni u koloni Račun. Kružići su koraci narudžbe (npr. Prihvaćeno, U pripremi, U dostavi, Račun otkucan, Plaćeno).',
      'Prazan kružić znači da korak nije urađen. Obojen kružić znači da jeste.',
    ],
    tasks: [
      {
        title: 'Obraditi novu narudžbu',
        steps: [
          'Otvori Narudžbe → Sve narudžbe. Nove su na vrhu.',
          'Klikni na red da vidiš artikle, kupca, adresu i napomenu.',
          'U koloni Račun otvori padajući meni i štikliraj korak koji je urađen, npr. Prihvaćeno.',
          'Kad pošalješ paket, štikliraj U dostavi. Kad je plaćeno, štikliraj Plaćeno.',
        ],
      },
      {
        title: 'Vratiti korak koji je greškom štikliran',
        steps: ['Otvori isti padajući meni u koloni Račun.', 'Skini kvačicu sa tog koraka.', 'Status i stanje artikala se sami vrate.'],
      },
      {
        title: 'Otkazati narudžbu',
        steps: ['Štikliraj korak Otkazano.', 'Upiši razlog kad te pita: kupac ga dobija u mejlu.', 'Roba se sama vraća na stanje.'],
      },
      {
        title: 'Naći narudžbu',
        steps: [
          'Lijevo od pretrage izaberi po čemu tražiš: broj narudžbe, ime, firma, JIB, grad, status ili artikal.',
          'Upiši tekst u pretragu.',
          'Za firme uključi prekidač Prikaži firme.',
        ],
      },
      {
        title: 'Označiti narudžbu zastavicom ili napomenom',
        steps: [
          'Klikni na red da otvoriš narudžbu.',
          'Izaberi zastavicu (npr. Hitno, Čeka uplatu).',
          'Upiši internu napomenu i sačuvaj. Kupac je nikad ne vidi.',
        ],
      },
    ],
    notes: [
      'Status se mijenja samo kvačicama u koloni Račun. Status prati najdesniji štiklirani korak koji mijenja status.',
      'Kupac dobija mejl kad je narudžba Prihvaćena, kad prvi put krene U dostavi i kad je Otkazana.',
      'Stanje artikala za narudžbu nikad ne ispravljaj ručno: narudžba ga sama skida i vraća.',
      'Sporna narudžba: otvori je i uključi Sporna narudžba. Prekidač Samo sporne prikazuje samo njih.',
      'Izvoz (dugme Export) snima listu kao CSV fajl koji se otvara u Excelu.',
    ],
  },
  {
    id: 'offers',
    title: 'Ponude i predračuni',
    what: [
      'Narudžbe → Ponude su ponude i sve narudžbe firmi. Narudžba firme sa sajta (plaćanje virmanom) dođe ovdje sama.',
      'Ponuda ostaje u Ponudama na svakom koraku: prihvaćena, spakovana, fakturisana ili otkazana. Dok nije prihvaćena, ne drži robu na stanju.',
      'Predračun je A4 dokument na memorandumu Nora Plast. Kupac ga dobija mejlom kao PDF u prilogu.',
    ],
    tasks: [
      {
        title: 'Napraviti ponudu ručno',
        steps: [
          'Narudžbe → Ponude → Nova ponuda (gore desno).',
          'Upiši mejl kupca, firmu ili ime, adresu, PIB i JIB.',
          'Dodaj artikle i količine, pa sačuvaj.',
        ],
      },
      {
        title: 'Poslati predračun kupcu',
        steps: [
          'U redu ponude klikni ikonicu koverte.',
          'Otvori se predračun: lijevo su polja, desno je pregled A4 lista.',
          'Provjeri broj, datum, kupca i stavke. Možeš mijenjati MPC, VPC, rabat i količinu, dodati ili ukloniti stavku.',
          'Desno od svake stavke piše koliko ona košta sa PDV-om, poslije rabata. Ispod stavki je ukupno Za uplatu.',
          'Klikni Puni prikaz da vidiš list u pravoj veličini, tačno kako ga kupac dobija.',
          'Klikni Pošalji mejlom i potvrdi.',
          'Kupac dobija kratak mejl (iznos, žiro račun) i predračun kao PDF. Korak Predračun poslan se sam štiklira.',
        ],
      },
      {
        title: 'Sačuvati predračun bez slanja',
        steps: ['Otvori kovertu, napravi izmjene i klikni Sačuvaj.', 'Kad je sljedeći put otvoriš, izmjene su tu.'],
      },
      {
        title: 'Krenuti ispočetka',
        steps: ['U prozoru predračuna klikni Ponovo popuni iz narudžbe.', 'Sve izmjene se brišu i predračun se ponovo popuni iz narudžbe.'],
      },
      {
        title: 'Podesiti cijenu stavke: MPC i VPC',
        steps: [
          'Svaka stavka ima dva polja za cijenu: MPC (sa PDV-om) i VPC (bez PDV-a).',
          'MPC je maloprodajna cijena sa PDV-om 17%, ona koju kupac vidi na sajtu. Predračun je sam popuni iz narudžbe.',
          'VPC je veleprodajna cijena bez PDV-a: MPC umanjena za 14,53%. Primjer: MPC 100,00 KM daje VPC 85,47 KM.',
          'Promijeniš MPC i VPC se sam preračuna. Upišeš VPC i MPC se sam preračuna (VPC + 17% PDV). Upiši onu koju znaš.',
          'Na predračunu koji kupac dobija obje cijene su u svojim kolonama (VPC bez PDV, MPC sa PDV). Ispod tabele piše šta je koja.',
          'Ovo mijenja samo predračun. Cijena artikla na sajtu i u Artiklima ostaje ista.',
        ],
      },
      {
        title: 'Dati rabat (popust) na jednu stavku',
        steps: [
          'U polje Rabat % te stavke upiši popust, npr. 10 za 10%.',
          'Svaka stavka ima svoj rabat, pa jedan artikl može imati 5%, a drugi 20%. Dostava je takođe stavka i može dobiti rabat.',
          'Kad se predračun popuni iz narudžbe, rabat stavke već sadrži popust kupca (tier) i popust narudžbe.',
          'Na kraju predračuna i dalje stoje Ukupno, -Rabat (zbir svih rabata), Osnovica za PDV, +PDV i Za uplatu.',
        ],
      },
      {
        title: 'Šta se dešava kad se predračun pošalje',
        steps: [
          'Kupac dobija mejl i PDF, a korak Predračun poslan se štiklira.',
          'Sistem zapamti stavke tačno onakve kakve su poslane: cijene, rabate, dostavu i ručno dodane stavke.',
          'Kad ta narudžba postane prodaja (poslana, spremna za preuzimanje, fakturisana…), Analitika je računa po tim stavkama, a ne po narudžbi. Tako se rabati sa predračuna vide u prihodu.',
          'Ako se poslije slanja promijene artikli, količine, cijene, dostava ili kupac u narudžbi, Analitika se vraća na obračun po narudžbi. Tada pošalji predračun ponovo.',
        ],
      },
    ],
    notes: [
      'Bez žiro računa u Podešavanja → Podaci o firmi predračun se ne može poslati.',
      'Broj predračuna ide redom u godini: poslije 548/2026 dolazi 549/2026.',
      'Ako se artikli u narudžbi promijene poslije čuvanja, predračun se sam ponovo popuni iz narudžbe (isti broj) i to piše gore u prozoru. Provjeri ga prije slanja.',
      'Promjena cijene ili rabata u predračunu ne mijenja narudžbu, stanje ni cijenu artikla. Iznos narudžbe u listi ostaje kakav jeste, a samo Analitika broji iznos sa poslanog predračuna. Narudžba se mijenja u uređivaču narudžbe.',
      'Sačuvan predračun koji nije poslan ne ulazi u Analitiku. Ulazi samo ono što je poslano kupcu.',
      'Koverta postoji na svakoj otvorenoj ponudi. Na otkazanoj i vraćenoj ponudi je nema.',
    ],
  },
  {
    id: 'products',
    title: 'Artikli',
    what: [
      'Artikli → Svi artikli je spisak svega što prodavnica prodaje. Cijena, količina i nabavna cijena se mijenjaju direktno u tabeli.',
      'Interna šifra / SKU je vaša šifra artikla. EAN je bar kod sa pakovanja.',
    ],
    tasks: [
      {
        title: 'Dodati novi artikal',
        steps: [
          'Artikli → Novi artikal.',
          'Upiši naziv, šifru, cijenu i količinu, pa izaberi kategoriju i proizvođača.',
          'Dodaj slike (prva je glavna) i opis.',
          'Sačuvaj. Artikal se na sajtu vidi tek kad je uključen prekidač Objavljeno.',
        ],
      },
      {
        title: 'Sakriti artikal sa sajta',
        steps: ['Na artiklu ili u listi isključi prekidač Objavljeno.', 'Artikal ostaje u adminu, ali ga kupci više ne vide.'],
      },
      {
        title: 'Staviti ribbon ili okvir na artikal',
        steps: [
          'Otvori artikal → Stanje i dodaci.',
          'Štikliraj ribbon (npr. Novo, Najprodavanije). Ribboni se prave u Podešavanja → Ribboni.',
          'Po želji uključi okvir za isticanje i izaberi boju, pa sačuvaj.',
        ],
      },
      {
        title: 'Označiti artikal za tim (zastavica)',
        steps: [
          'U listi artikala klikni ikonicu zastavice ispod statusa.',
          'Izaberi zastavicu, npr. Provjeriti cijenu ili Naručiti još.',
          'Dugme Flags iznad tabele prikazuje samo artikle sa izabranim zastavicama.',
        ],
      },
      {
        title: 'Izabrati šta je u Super ponudi, Najprodavanije i preporuke',
        steps: [
          'Artikli → Grupe proizvoda.',
          'Izaberi grupu, desno pronađi artikal i dodaj ga. Lijevo ga izbaciš iz grupe.',
        ],
      },
      {
        title: 'Napraviti svoju grupu sa svojom stranicom (npr. Novo u ponudi)',
        steps: [
          'Artikli → Grupe proizvoda → + Nova grupa.',
          'Upiši naziv i klikni Napravi grupu. Od naziva se pravi adresa stranice, npr. /shop/grupa/novo-u-ponudi, i ne mijenja se ni kad promijeniš naziv.',
          'Desno pronađi artikle i dodaj ih. Lijevo im strelicama mijenjaš redoslijed ili ih izbacuješ.',
          'Uključi Pusti na web (svoja stranica) da grupa dobije stranicu, i Na početnoj (slider) ako je hoćeš i na početnoj.',
          'Klikni Sačuvaj. Link stranice piše ispod prekidača; možeš ga staviti i u Podešavanja → Meni.',
        ],
      },
    ],
    notes: [
      'Artikli → Nema na stanju pokazuje sve čega nema, da znaš šta naručiti.',
      'Zastavice artikala kupci nikad ne vide. Prave se u Podešavanja → Zastavice artikala.',
      'Na sajtu se artikal pojavi na vrhu liste kad ga objaviš. Kad ga isključiš pa ponovo uključiš, opet ide na vrh, kao nov.',
    ],
  },
  {
    id: 'catalog',
    title: 'Kategorije, proizvođači i atributi',
    what: [
      'Kategorije su meni prodavnice (npr. Filamenti → PLA). Proizvođači su brendovi (npr. Creality).',
      'Atributi su osobine artikla (npr. Materijal, Boja, Vrsta). Od njih se prave filteri sa strane na sajtu.',
    ],
    tasks: [
      {
        title: 'Dodati kategoriju',
        steps: ['Kategorije → Nova kategorija.', 'Upiši naziv, izaberi nadkategoriju ako je podkategorija, i sačuvaj.'],
      },
      {
        title: 'Napraviti novi filter na sajtu',
        steps: [
          'Atributi → Novi atribut (npr. Prečnik).',
          'Na kategoriji uključi taj atribut.',
          'Na artiklima te kategorije upiši vrijednost (npr. 1,75 mm). Filter se sam pojavi na sajtu.',
        ],
      },
    ],
  },
  {
    id: 'sales',
    title: 'Akcije (sniženja)',
    what: [
      'Akcija je sniženje sa datumom početka i kraja. Na sajtu se vidi samo između ta dva datuma.',
      'Svaka akcija ima svoju boju. Artikli na akciji u cijelom adminu imaju oznaku akcije u toj boji, a klik na oznaku otvara akciju.',
    ],
    tasks: [
      {
        title: 'Staviti artikle na akciju',
        steps: [
          'Akcije → otvori akciju (ili napravi novu sa nazivom, datumima i bojom).',
          'Dodaj artikle: pretraži po nazivu ili šifri, upiši akcijsku cijenu i klikni Dodaj. Sačuva se odmah.',
          'Akcijsku cijenu mijenjaš direktno u listi: upiši je i pritisni Enter.',
        ],
      },
    ],
    notes: ['Jedan artikal može biti samo na jednoj akciji u isto vrijeme.', 'Kupac sa tierom dobija bolji od dva popusta, a ne oba zajedno.'],
  },
  {
    id: 'warehouse',
    title: 'Magacin',
    what: [
      'Skener: kad roba stigne ili ode, skeniraš bar kod i dodaš ili skineš komade. Stanje na sajtu se odmah promijeni.',
      'Inventar: stvari koje firma ima, a ne prodaje (printeri, alat).',
      'Naljepnice: štampanje naljepnica sa bar kodom. Istorija: svaka promjena stanja, ko je napravio i zašto.',
    ],
    tasks: [
      {
        title: 'Primiti robu',
        steps: ['Magacin → Skener.', 'Skeniraj bar kod (ili upiši šifru).', 'Upiši koliko je komada stiglo i potvrdi.'],
      },
      {
        title: 'Odštampati naljepnice',
        steps: [
          'Magacin → Naljepnice.',
          'Dodaj artikle pretragom ili ih pošalji iz Skenera ili Inventara dugmetom Label.',
          'Izaberi veličinu naljepnice i štampaj.',
        ],
      },
    ],
    notes: ['Kad se broj ne slaže, pogledaj Magacin → Istorija: tu piše ko je i kada promijenio stanje.'],
  },
  {
    id: 'actions',
    title: 'Potrebne radnje, upozorenja i zadaci',
    what: [
      'Potrebne radnje pokazuje šta treba popraviti (npr. artikal bez slike ili cijene). Svaki red ima polje za vašu napomenu.',
      'Upozorenja o stanju pokazuje artikle kojih je malo ili ih nema. Tu je i lista za naručivanje.',
      'Zadaci radnika su vaši zadaci za tim, sa opisom.',
    ],
    tasks: [
      {
        title: 'Dodati artikal na listu za naručivanje',
        steps: [
          'Potrebne radnje → Upozorenja o stanju.',
          'U polje Dodaj na listu za naručivanje upiši naziv. Ako ga nema u katalogu, dodaj ga kao novu stavku.',
          'Po želji upiši nabavnu cijenu.',
        ],
      },
    ],
  },
  {
    id: 'customers',
    title: 'Kupci',
    what: [
      'Kupci su svi registrovani korisnici sajta: kad su se registrovali, kad su se zadnji put prijavili, koliko su potrošili i koji tier imaju.',
      'Status kupca je zastavica tima (npr. Dobar kupac, Sporan). Vidi se pored kupca na svakoj njegovoj narudžbi i ponudi. Crveni status znači sporan kupac.',
    ],
    tasks: [
      {
        title: 'Označiti kupca',
        steps: [
          'Kupci → otvori kupca, ili otvori bilo koju njegovu narudžbu.',
          'U dijelu O kupcu izaberi status i upiši napomenu o kupcu.',
          'Klikni Sačuvaj kupca.',
        ],
      },
      {
        title: 'Pomoći kupcu koji je zaboravio lozinku',
        steps: [
          'Kupci → otvori kupca → Pošalji mejl za novu lozinku.',
          'Kupac dobija šestocifreni kod i link. Na sajtu sam upiše kod i izabere novu lozinku.',
        ],
      },
      {
        title: 'Dati kupcu tier ili avatar ručno',
        steps: ['Kupci → otvori kupca.', 'Izaberi tier popusta ili avatar i sačuvaj.'],
      },
    ],
    notes: ['Napomena o kupcu je ista na svim njegovim narudžbama. Napomena narudžbe važi samo za tu narudžbu.'],
  },
  {
    id: 'discounts',
    title: 'Popusti: tierovi i promo kodovi',
    what: [
      'Tier je stalni popust kupca (npr. Bronze 5%, Silver 10%). Kupac ga dobija sam kad potroši određeni iznos, ili mu ga dodijeliš ručno.',
      'Promo kod je kod koji kupac upiše u korpi. Radi samo između svojih datuma.',
    ],
    tasks: [
      {
        title: 'Podesiti tierove',
        steps: [
          'Podešavanja → Tierovi popusta.',
          'Za svaki tier upiši naziv, popust u % i od koliko KM potrošnje važi.',
          'Ako tier treba važiti samo za neke kategorije, klikni Izaberi kategorije i štikliraj ih. Jedna kvačica na glavnoj grupi pokriva i sve njene podkategorije. Pretraga pomaže da brzo nađeš kategoriju.',
          'Isti popust za sve postavi jedan procenat svim izabranim kategorijama.',
          'Sačuvaj podešavanja.',
        ],
      },
      {
        title: 'Napraviti promo kod',
        steps: ['Promo kodovi → Novi promo kod.', 'Upiši kod, popust i datume od-do, pa sačuvaj.'],
      },
      {
        title: 'Vidjeti koliko je kod donio',
        steps: [
          'Promo kodovi → Statistika i izaberi period.',
          'Vidiš koliko puta je kod korišten, koliko su kupci uštedjeli i koliki je prihod.',
          'Klik na broj korištenja otvara te narudžbe.',
        ],
      },
    ],
    notes: [
      'Na artiklu koji je već na akciji kupac dobija bolji od dva popusta: akcija 10% i tier 15% daju 15%, a ne 25%.',
      'Tier dodijeljen ručno ostaje. Potrošnja ga može samo podići.',
    ],
  },
  {
    id: 'newsletter',
    title: 'Pretplatnici i newsletter',
    what: [
      'Pretplatnici su ljudi koji su se sami prijavili na newsletter (u podnožju sajta ili u kartici koja iskače). Nisu svi registrovani kupci.',
      'Prijavljeni kupac koji se još nije izjasnio dobije prozor: Želite li primati mejlove o akcijama i novitetima? Da ga stavi među pretplatnike (i na Zoho listu), Ne ga skine. Odgovor se vidi u Kupci → kupac (Mejlovi o akcijama) i kupac ga mijenja u svom profilu.',
      'Ko kaže Da prije prve narudžbe dobije kod DOBRODOSLI5 za 5% na prvu narudžbu, na ekranu i na mejl. Kod važi samo jednom i samo za prvu narudžbu.',
      'Newsletter se piše u adminu, a šalje ga Zoho Campaigns. Zoho dodaje link za odjavu i broji otvaranja.',
    ],
    tasks: [
      {
        title: 'Poslati newsletter',
        steps: [
          'Pretplatnici → Nova kampanja.',
          'Izaberi primaoce: Svi na Zoho listi, ili Samo pretplatnici označeni u tabeli (njih prvo označi).',
          'Upiši naslov i tekst.',
          'Klikni Pošalji probu meni. Proba ide samo na test listu, sa oznakom [PROBA]. Provjeri je u svom sandučetu.',
          'Klikni Pošalji svima ili Pošalji označenim. Pročitaj pitanje (piše kome ide i koliko ljudi), pa potvrdi.',
        ],
      },
      {
        title: 'Dodati pretplatnika ručno',
        steps: ['Pretplatnici → Dodaj pretplatnika.', 'Upiši mejl. Adresa ide u prodavnicu i na Zoho listu.'],
      },
    ],
    notes: [
      'Ako je izabrano Svi pretplatnici, mejl ide SVIMA. Za par osoba prvo ih označi u tabeli i provjeri broj prije slanja.',
      'Zoho se povezuje jednom u Podešavanja → Zoho Campaigns. Ako veza pukne, tamo klikni Poveži ponovo.',
      'Kampanja koja nije uspjela ima crveni red sa razlogom (npr. pošiljalac nije potvrđen u Zohu).',
    ],
  },
  {
    id: 'email-list',
    title: 'Lista mejlova (svi kupci za CC/Bcc)',
    what: [
      'Podešavanja → Lista mejlova ima svaku mejl adresu prodavnice tačno jednom: registrovane kupce i sve koji su ikad naručili.',
      'Adrese su u grupama po 100. Nove adrese se same dodaju na kraj liste.',
    ],
    tasks: [
      {
        title: 'Poslati mejl svim kupcima (npr. Black Friday)',
        steps: [
          'Otvori Podešavanja → Lista mejlova.',
          'Kod Grupe 1 klikni Kopiraj. Grupa postane zelena.',
          'U Gmailu ili Outlooku otvori novi mejl, klikni Bcc i zalijepi (Ctrl+V). Doda se svih 100 adresa.',
          'Napiši naslov i tekst i pošalji.',
          'Ponovi za Grupu 2, 3… Zelene grupe su već poslane.',
        ],
      },
    ],
    notes: [
      'Uvijek lijepi u Bcc, ne u To ili CC. U Bcc kupci ne vide tuđe adrese.',
      'Zelene oznake se pamte samo u ovom pregledaču. Obriši oznake kreće ispočetka.',
      'Shop ove mejlove ne šalje sam. Šalješ ih ti iz svog mejla.',
    ],
  },
  {
    id: 'blog-pages',
    title: 'Blog, info stranice i meni',
    what: [
      'Blog je WordPress sajt blog.3dpartshop.com. Postovi se pišu u adminu pod Blog, a početna sajta pokazuje zadnje objavljene.',
      'Info stranice su stranice kao Dostava ili Uslovi kupovine (adresa /info/…).',
      'Meni (Podešavanja → Meni) je glavni meni na vrhu sajta.',
    ],
    tasks: [
      {
        title: 'Napisati blog post',
        steps: [
          'Blog → Novi post.',
          'Upiši naslov, tekst i kratak opis, dodaj glavnu sliku (Učitaj sliku) i izaberi kategorije.',
          'Snimi nacrt ga čuva skrivenog. Objavi ga stavlja na blog.',
        ],
      },
      {
        title: 'Napraviti info stranicu',
        steps: [
          'Info stranice → nova stranica.',
          'Upiši naslov, adresu i tekst. Uključi Objavljeno i izaberi da li ide u podnožje sajta.',
          'Slika na vrhu (nije obavezna): u dijelu Slika na vrhu stranice izaberi sliku za računar (2880 x 1080) i za telefon (1080 x 1680).',
          'Sačuvaj stranicu. Slika se vidi i u Podešavanja → Slike stranica, gdje se može birati i info stranica.',
        ],
      },
    ],
    notes: [
      'Blog se povezuje jednom u Podešavanja → Blog (WordPress), sa WordPress korisnikom i lozinkom. Ako post ne može da se sačuva, poruka kaže da provjeriš vezu. Tekst ostaje u editoru, ništa se ne gubi.',
    ],
  },
  {
    id: 'site-look',
    title: 'Izgled sajta',
    what: [
      'Sve ovo je u Podešavanjima, svaka stvar u svojoj stavci menija lijevo:',
      'Gornji baner: red teksta na samom vrhu sajta, npr. najava akcije. Prazan znači da ga nema.',
      'Slajder na početnoj: veliki slajdovi na početnoj. Slajd sa slikom je gotova slika za računar i telefon. Slajd sa sadržajem sajt nacrta od naslova, teksta, dugmeta i slike artikla.',
      'Pločice na početnoj: dvije pločice ispod slajdera (3D filamenti i 3D printeri): slika, naslov, tekst, dugme i link.',
      'Slike stranica: baner iznad artikala na izabranoj stranici (kategorija, svi artikli, stranica artikla).',
      'Ribboni: oznake na kartici artikla (Novo, Najprodavanije…). Avatari: slike koje kupci biraju za profil. Društvene mreže: linkovi u podnožju.',
    ],
    tasks: [
      {
        title: 'Promijeniti sliku ili tekst na početnoj',
        steps: [
          'Podešavanja → Slajder na početnoj (ili Pločice na početnoj).',
          'Promijeni sliku, tekst ili link. Pregled odmah pokazuje kako izgleda.',
          'Sačuvaj podešavanja. Na sajtu se vidi za najviše 5 minuta.',
        ],
      },
    ],
  },
  {
    id: 'company',
    title: 'Podaci o firmi, dostava i osvježavanje sajta',
    what: [
      'Podaci o firmi: mejl, telefon, adresa, JIB i žiro račun. Ispisuju se na sajtu i na predračunu.',
      'Dostava: pošte koje kupac bira pri narudžbi (logo, naziv, cijena i opis) i besplatna dostava preko limita.',
      'Osvježavanje sajta (na dnu Podataka o firmi): sajt sam pokupi promjene iz admina za najviše 5 minuta. Dugme Osvježi sajt sada mu to javi odmah.',
    ],
    tasks: [
      {
        title: 'Dodati poštu za dostavu',
        steps: [
          'Podešavanja → Dostava → Dodaj poštu.',
          'Dodaj logo, upiši naziv (npr. BH Pošta), cijenu i opis za kupca (npr. za koliko dana stiže).',
          'Strelicama poredaj pošte. Prva je kupcu unaprijed izabrana.',
          'Sačuvaj podešavanja (Save Settings).',
        ],
      },
      {
        title: 'Besplatna dostava preko limita',
        steps: [
          'Podešavanja → Dostava.',
          'Uključi Besplatna dostava preko limita i upiši od kojeg iznosa (cijena artikala).',
          'Sačuvaj. Isključeno znači da se dostava plaća (osim kod pošte sa svojim limitom).',
        ],
      },
      {
        title: 'Poseban limit za jednu poštu',
        steps: [
          'Podešavanja → Dostava, kod pošte upiši Besplatna od (KM).',
          'Sa tom poštom je dostava besplatna od tog iznosa, bez obzira na opšti limit i prekidač.',
          'Prazno polje: za tu poštu važi opšti limit (ili se uvijek plaća ako je prekidač isključen). Sačuvaj podešavanja.',
          'Da pošta nikad ne bude besplatna, isključi njen prekidač Može biti besplatna. Sajt za nju onda ne piše ništa o besplatnoj dostavi.',
        ],
      },
    ],
    notes: [
      'Pošta s isključenim Ponuđena na sajtu se ne nudi kupcima. Bez ijedne pošte kupac ne bira, plaća jednu cijenu dostave.',
      'Izabrana pošta piše na narudžbi (Detalji → Shipping) i u mejlovima o narudžbi.',
      'Bez žiro računa predračun se ne može poslati.',
      'Polje Tajna mora biti isto kao REVALIDATE_SECRET na hostingu sajta. Ne mijenjaj ga bez dogovora.',
    ],
  },
  {
    id: 'analytics',
    title: 'Analitika',
    what: [
      'Analitika → Prodaja i narudžbe: prodaja po danima, najprodavaniji artikli i kupci. Filtrira se po kategoriji, proizvođaču i kupcu.',
      'Analitika → Google Analytics: posjete sajtu, odakle ljudi dolaze, koje stranice gledaju, uređaji i kupovine.',
      'Narudžba se broji kao prodaja tek kad je poslana ili spremna za preuzimanje.',
      'Prihod: artikli sa PDV-om, poslije svih popusta (tier, popust narudžbe, rabat). Dostava se ne računa u prihod, nego posebno.',
      'Naplaćena dostava: koliko su kupci platili za dostavu. Trošak dostave: šta smo platili kuriru. Ako je uplata kuriru upisana, uzima se ona, a ako nije, procjena po narudžbi iz Podešavanja.',
      'Nabavna cijena: trenutna nabavna cijena artikla iz Artikala, ne ona od dana narudžbe. Artikli bez nabavne cijene su posebno navedeni, a za njih se profit ne računa.',
      'Profit = prihod + naplaćena dostava − trošak dostave − nabavna cijena.',
    ],
    tasks: [
      {
        title: 'Vidjeti narudžbe iza nekog broja',
        steps: [
          'Izaberi period gore (od – do) i po potrebi filter: kategorija, proizvođač ili kupac.',
          'Klikni na broj (npr. Prihod ili Narudžbe). Otvori se lista narudžbi koje taj broj čine.',
          'Klik na broj narudžbe otvara tu narudžbu u novom tabu.',
          'Narudžba sa plavom oznakom Predračun računata je po poslanom predračunu (njegove cijene i rabati), a ne po narudžbi.',
        ],
      },
    ],
    notes: [
      'Sa filterom po kategoriji ili proizvođaču broje se samo te stavke, a narudžba nosi svoj dio dostave. Ručno dodane stavke predračuna (bez artikla) broje se samo bez filtera.',
      'Google Analytics se povezuje jednom u Podešavanja → Google Analytics (Property ID i JSON ključ servisnog naloga iz Google Clouda). Ako provjera veze ne uspije, poruka kaže zašto.',
    ],
  },
  {
    id: 'assistant',
    title: 'Chat asistent na sajtu',
    what: [
      'Dugme Pitajte asistenta dolje desno na sajtu je AI asistent. Odgovara samo o 3D štampi i artiklima prodavnice i šalje kupca na podršku kad ne zna.',
      'Na pitanje za najjeftiniji ili najskuplji artikal (npr. najjeftiniji PETG) poreda sve odgovarajuće artikle po cijeni koju kupac plaća (i akcijskoj) i kaže prvi.',
    ],
    tasks: [
      {
        title: 'Uključiti ili isključiti chat',
        steps: ['Podešavanja → Chat asistent.', 'Uključi ili isključi Prikaži chat na sajtu i sačuvaj.'],
      },
    ],
    notes: [
      'Dnevni limit potrošnje: kad chat u jednom danu potroši toliko, sakrije se do sutra i admin pokaže obavještenje.',
      'Kad na AI nalogu nestane novca, chat sam nestane sa sajta.',
    ],
  },
  {
    id: 'employees',
    title: 'Zaposleni i pristup',
    what: ['Zaposleni su nalozi tima. Vlasnik za svakog bira šta smije vidjeti i mijenjati.'],
    tasks: [
      {
        title: 'Dati zaposlenom pristup',
        steps: [
          'Zaposleni → otvori zaposlenog → izmjena.',
          'Za svaki dio izaberi Bez pristupa, Pregled ili Pregled i uređivanje.',
          'Sačuvaj. Zaposleni vidi promjenu kad se ponovo prijavi.',
        ],
      },
    ],
    notes: ['Nalozi sa oznakom Puni pristup su vlasnički i ne mijenjaju se tu.'],
  },
  {
    id: 'website',
    title: 'Šta kupac vidi na sajtu',
    what: [
      'Filteri: na računaru su lijevo, inicijalno zatvoreni, da stane više artikala u red. Otvaraju se plavim jezičkom Filteri na lijevoj ivici. Na telefonu je dugme Filteri iznad artikala.',
      'Newsletter kartica: poslije 20 sekundi ili pola stranice kupcu se ponudi prijava na newsletter. Ako je zatvori, ne vraća se 30 dana.',
      'Korpa pokazuje koliko fali do besplatne dostave (samo kad je besplatna dostava uključena). Preporuke u korpi su iz Grupe proizvoda.',
      'Pri narudžbi kupac bira poštu. Cijena dostave i UKUPNO odmah prate izabranu poštu.',
      'Firme koje naruče na sajtu plaćaju virmanom. Njihova narudžba dođe u Ponude i šalješ im predračun.',
    ],
  },
  {
    id: 'claude-chrome',
    title: 'Claude ekstenzija za Chrome',
    what: [
      'Claude u Chrome-u je pomoćnik koji radi u tvom pregledniku: dobiješ gotov tekst (prompt), zalijepiš ga i Claude sam klikće po adminu i uradi posao.',
      'Treba ti Google Chrome na računaru (ne radi na telefonu) i Claude nalog s plaćenim planom.',
      'Link do ekstenzije: https://chromewebstore.google.com/detail/claude/fcoeoabgfenejglbffodgkkbkcdhcgfn',
    ],
    tasks: [
      {
        title: 'Instalirati ekstenziju',
        steps: [
          'Otvori Google Chrome na računaru.',
          'Otvori link: https://chromewebstore.google.com/detail/claude/fcoeoabgfenejglbffodgkkbkcdhcgfn (izdavač je Anthropic).',
          'Klikni Dodaj u Chrome (Add to Chrome), pa Dodaj ekstenziju.',
          'Gore desno klikni ikonu slagalice (Ekstenzije) i pribadaču pored Claude, da ikona stalno stoji u traci.',
          'Klikni ikonu Claude i prijavi se svojim Claude nalogom.',
        ],
      },
      {
        title: 'Pokrenuti dobijeni prompt u adminu',
        steps: [
          'Otvori admin (https://admin.3dpartshop.com) i prijavi se.',
          'Klikni ikonu Claude gore desno. Sa strane se otvori prozor za razgovor.',
          'Zalijepi prompt koji si dobio i pošalji ga.',
          'Kad Claude pita smije li raditi na stranici, dozvoli samo za admin.3dpartshop.com.',
          'Prati šta radi. Kad završi, provjeri rezultat i klikni Sačuvaj ako to već nije uradio.',
        ],
      },
    ],
    notes: [
      'Ne upisuj Claude-u lozinke i ne daj mu podatke kartica. U admin se prijavi sam.',
      'Rad možeš zaustaviti u svakom trenutku dugmetom Stop u prozoru Claude.',
      'Ako ikona nije vidljiva: Chrome meni (tri tačke) → Ekstenzije → Upravljanje ekstenzijama i provjeri da je Claude uključen.',
    ],
  },
  {
    id: 'problems',
    title: 'Kad nešto ne radi',
    what: ['Najčešće stvari i šta uraditi:'],
    notes: [
      'Promjena se ne vidi na sajtu: sačekaj 5 minuta. Ako je hitno: Podešavanja → Podaci o firmi → Osvježi sajt sada. Sajt otvori sa Ctrl+Shift+R (Mac: Cmd+Shift+R).',
      'Ne mogu poslati predračun: provjeri da je u Podešavanja → Podaci o firmi upisan žiro račun i da ponuda ima mejl kupca.',
      'Predračun ima pogrešne artikle: klikni Ponovo popuni iz narudžbe.',
      'Ne vidim narudžbu firme u Sve narudžbe: firme su u Ponudama. U Sve narudžbe se vide samo uz prekidač Prikaži firme.',
      'Newsletter nije poslan: crveni red ispod kampanje kaže razlog. Najčešće treba ponovo Poveži u Podešavanja → Zoho Campaigns.',
      'Blog ne čuva post: Podešavanja → Blog (WordPress) → Provjeri vezu.',
      'Stanje se ne slaže: Magacin → Istorija pokazuje svaku promjenu.',
      'Ništa od ovoga: zapiši šta si kliknuo, šta je pisalo na ekranu (najbolje slika ekrana) i pošalji to.',
    ],
  },
]

const en: GuideSection[] = [
  {
    id: 'start',
    title: 'Getting started',
    what: [
      'The admin is where the whole shop is run: orders, offers, products, customers, sales and how the site looks.',
      'The menu is on the left. A click on a name opens its items. A red number next to an item means something new or something to do.',
    ],
    tasks: [
      { title: 'Change the language of the admin', steps: ['Click EN or SR at the top right.', 'The whole admin, and this guide, change at once.'] },
      {
        title: 'Save a change in Settings',
        steps: ['Change what you need.', 'Click the purple Save Settings button (bottom right).', 'Wait for the green message. Only then is it saved.'],
      },
    ],
    notes: [
      'Nothing from Settings reaches the site until you click Save Settings.',
      'Changes made in the admin (prices, products, pictures, menu) show on the site within 5 minutes.',
      'Each employee sees only the parts of the admin the owner allowed.',
    ],
  },
  {
    id: 'orders',
    title: 'Orders',
    what: [
      'Orders → All orders are the orders of people. The orders of companies are always in Offers.',
      'Each row has circles in the Status column and a dropdown in the Invoice column. The circles are the steps of the order (e.g. Accepted, Preparing, Shipping, Invoiced, Paid).',
      'An empty circle means the step is not done. A colored circle means it is.',
    ],
    tasks: [
      {
        title: 'Handle a new order',
        steps: [
          'Open Orders → All orders. The new ones are at the top.',
          'Click the row to see the products, the customer, the address and the note.',
          'In the Invoice column open the dropdown and tick the step that is done, e.g. Accepted.',
          'When the parcel leaves, tick Shipping. When it is paid, tick Paid.',
        ],
      },
      { title: 'Undo a step ticked by mistake', steps: ['Open the same dropdown in the Invoice column.', 'Untick the step.', 'The status and the stock go back by themselves.'] },
      { title: 'Cancel an order', steps: ['Tick the Cancelled step.', 'Type the reason when asked: the customer gets it by e-mail.', 'The stock comes back by itself.'] },
      {
        title: 'Find an order',
        steps: [
          'Left of the search, choose what to search by: order number, name, company, JIB, city, status or product.',
          'Type into the search.',
          'For companies switch on Show companies.',
        ],
      },
      {
        title: 'Mark an order with a flag or a note',
        steps: ['Click the row to open the order.', 'Pick a flag (e.g. Urgent, Waiting for payment).', 'Type an internal note and save. The customer never sees it.'],
      },
    ],
    notes: [
      'The status changes only with the ticks in the Invoice column. It follows the rightmost ticked step that changes the status.',
      'The customer gets an e-mail when the order is Accepted, when it first goes Shipping and when it is Cancelled.',
      'Never correct the stock of an order by hand: the order takes it and gives it back by itself.',
      'Disputed order: open it and switch on Disputed order. The Disputed only switch shows only those.',
      'Export saves the list as a CSV file that opens in Excel.',
    ],
  },
  {
    id: 'offers',
    title: 'Offers and proformas',
    what: [
      'Orders → Offers holds the offers and all orders of companies. A company order from the site (bank transfer) arrives here by itself.',
      'An offer stays in Offers at every step: accepted, packed, invoiced or cancelled. Until it is accepted it holds no stock.',
      'The proforma is an A4 document on the Nora Plast letterhead. The customer gets it by e-mail as an attached PDF.',
    ],
    tasks: [
      {
        title: 'Make an offer by hand',
        steps: ['Orders → Offers → New offer (top right).', 'Type the customer\'s e-mail, the company or name, the address, PIB and JIB.', 'Add products and quantities, then save.'],
      },
      {
        title: 'Send the proforma to the customer',
        steps: [
          'Click the envelope icon on the offer\'s row.',
          'The proforma opens: fields on the left, a preview of the A4 sheet on the right.',
          'Check the number, the date, the buyer and the lines. You can change the MPC, the VPC, the rabat and the quantity, and add or remove a line.',
          'Next to each line is what it costs with VAT after its rabat. Under the lines is the total To pay.',
          'Full view shows the sheet at its real size, exactly as the customer gets it.',
          'Click Send by email and confirm.',
          'The customer gets a short e-mail (amount, bank account) and the proforma as a PDF. The Proforma sent step is ticked by itself.',
        ],
      },
      { title: 'Save the proforma without sending', steps: ['Open the envelope, make the changes and click Save.', 'Next time you open it, the changes are there.'] },
      { title: 'Start again', steps: ['Click Fill again from the order in the proforma window.', 'All changes are dropped and the proforma is filled from the order again.'] },
      {
        title: 'Set a line\'s price: MPC and VPC',
        steps: [
          'Every line has two price fields: MPC (with VAT) and VPC (without VAT).',
          'MPC is the retail price with 17% VAT, the one the customer sees on the site. The proforma fills it from the order.',
          'VPC is the wholesale price without VAT: MPC less 14.53%. Example: MPC 100.00 KM gives VPC 85.47 KM.',
          'Change the MPC and the VPC follows. Type the VPC and the MPC follows (VPC + 17% VAT). Type whichever you know.',
          'On the proforma the customer gets, both prices have their own column (VPC without VAT, MPC with VAT), and a note under the table says which is which.',
          'This changes the proforma only. The product\'s price on the site and in Products stays the same.',
        ],
      },
      {
        title: 'Give a rabat (discount) on one line',
        steps: [
          'Type the discount in that line\'s Rabat % field, e.g. 10 for 10%.',
          'Each line has its own rabat, so one product can have 5% and another 20%. The delivery is a line too and can get a rabat.',
          'When the proforma is filled from the order, a line\'s rabat already holds the customer\'s tier discount and the order discount.',
          'The end of the proforma still shows Ukupno, -Rabat (all rabats together), Osnovica za PDV, +PDV and Za uplatu.',
        ],
      },
      {
        title: 'What happens when the proforma is sent',
        steps: [
          'The customer gets the e-mail and the PDF, and the Proforma sent step is ticked.',
          'The lines are kept exactly as sent: prices, rabats, delivery and lines typed in by hand.',
          'Once that order becomes a sale (shipped, ready for pickup, invoiced…), Analytics counts it by those lines, not by the order. So the rabats of the proforma show in the revenue.',
          'If the products, quantities, prices, delivery or buyer of the order change after sending, Analytics goes back to counting by the order. Send the proforma again then.',
        ],
      },
    ],
    notes: [
      'Without a bank account in Settings → Company details the proforma cannot be sent.',
      'Proforma numbers go in order within the year: after 548/2026 comes 549/2026.',
      'If the products of the order change after the proforma was saved, it is filled again from the order (same number) and the window says so. Check it before sending.',
      'Changing a price or a rabat in the proforma does not change the order, the stock or the product\'s price. The order\'s amount in the list stays as it is; only Analytics counts the amount of the sent proforma. Change the order in the order editor.',
      'A proforma saved but not sent does not count in Analytics. Only what was sent to the customer does.',
      'Every open offer has the envelope. A cancelled or returned one has none.',
    ],
  },
  {
    id: 'products',
    title: 'Products',
    what: [
      'Products → All products lists everything the shop sells. The price, quantity and purchase price can be changed right in the table.',
      'Internal code / SKU is your code of the product. EAN is the barcode on the box.',
    ],
    tasks: [
      {
        title: 'Add a new product',
        steps: [
          'Products → Add new product.',
          'Type the name, code, price and quantity, then choose the category and the manufacturer.',
          'Add pictures (the first is the main one) and a description.',
          'Save. The product shows on the site only when Published is on.',
        ],
      },
      { title: 'Hide a product from the site', steps: ['Switch Published off on the product or in the list.', 'The product stays in the admin, but customers no longer see it.'] },
      {
        title: 'Put a ribbon or a frame on a product',
        steps: [
          'Open the product → Stock & extras.',
          'Tick a ribbon (e.g. New, Best seller). Ribbons are made in Settings → Ribbons.',
          'Optionally switch on the highlight frame and pick a color, then save.',
        ],
      },
      {
        title: 'Mark a product for the team (flag)',
        steps: [
          'In the products list click the flag icon under the status.',
          'Pick a flag, e.g. Check the price or Order more.',
          'The Flags button above the table shows only the products with the chosen flags.',
        ],
      },
      {
        title: 'Choose what is in Super offer, Best sellers and the recommendations',
        steps: ['Products → Product groups.', 'Pick a group, find the product on the right and add it. Remove it on the left.'],
      },
      {
        title: 'Make your own group with its own page (e.g. Novo u ponudi)',
        steps: [
          'Products → Product groups → + New group.',
          'Type the name and click Create group. The page address is made from the name, e.g. /shop/grupa/novo-u-ponudi, and stays when you rename the group.',
          'Find products on the right and add them. On the left, the arrows change their order and the x takes them out.',
          'Turn on Published (its own page) to give the group a page, and On the home page (slider) to show it on the home page too.',
          'Click Save. The page link is under the switches; you can also put it in Settings → Menu.',
        ],
      },
    ],
    notes: [
      'Products → Out of stock shows everything that is missing, so you know what to order.',
      'Customers never see product flags. They are made in Settings → Product flags.',
      'A product shows at the top of the site when it is published. Switched off and on again, it goes back to the top, like a new one.',
    ],
  },
  {
    id: 'catalog',
    title: 'Categories, manufacturers and attributes',
    what: [
      'Categories are the menu of the shop (e.g. Filaments → PLA). Manufacturers are the brands (e.g. Creality).',
      'Attributes are the properties of a product (e.g. Material, Color, Type). The filters on the side of the site are made from them.',
    ],
    tasks: [
      { title: 'Add a category', steps: ['Categories → New category.', 'Type the name, pick the parent category if it is a subcategory, and save.'] },
      {
        title: 'Make a new filter on the site',
        steps: ['Attributes → New attribute (e.g. Diameter).', 'Switch that attribute on in the category.', 'Fill in the value on the products of that category (e.g. 1.75 mm). The filter shows on the site by itself.'],
      },
    ],
  },
  {
    id: 'sales',
    title: 'Sales',
    what: [
      'A sale is a discount with a start and an end date. The site shows it only between those dates.',
      'Each sale has its own color. Products on a sale carry the sale\'s label in that color everywhere in the admin; a click on it opens the sale.',
    ],
    tasks: [
      {
        title: 'Put products on a sale',
        steps: [
          'Sales → open a sale (or make a new one with a name, dates and a color).',
          'Add products: search by name or code, type the sale price and click Add. It is saved at once.',
          'Change a sale price right in the list: type it and press Enter.',
        ],
      },
    ],
    notes: ['A product can be on one sale at a time.', 'A customer with a tier gets the better of the two discounts, not both.'],
  },
  {
    id: 'warehouse',
    title: 'Warehouse',
    what: [
      'Scanner: when goods come in or go out, scan the barcode and add or take off pieces. The stock on the site changes at once.',
      'Inventory: things the company owns and does not sell (printers, tools).',
      'Labels: barcode stickers. History: every stock change, who made it and why.',
    ],
    tasks: [
      { title: 'Receive goods', steps: ['Warehouse → Scanner.', 'Scan the barcode (or type the code).', 'Type how many pieces came and confirm.'] },
      {
        title: 'Print labels',
        steps: ['Warehouse → Labels.', 'Add products with the search, or send them from Scanner or Inventory with the Label button.', 'Choose the sticker size and print.'],
      },
    ],
    notes: ['When a number does not add up, look at Warehouse → History: it says who changed the stock and when.'],
  },
  {
    id: 'actions',
    title: 'Actions needed, stock alerts and tasks',
    what: [
      'Actions needed shows what has to be fixed (e.g. a product without a picture or a price). Each row has a field for your note.',
      'Stock alerts shows products that run low or out. The order list is there too.',
      'Workers tasks are your tasks for the team, with a description.',
    ],
    tasks: [
      {
        title: 'Add a product to the order list',
        steps: ['Actions needed → Stock alerts.', 'Type the name into Add to the order list. If it is not in the catalog, add it as a new item.', 'Optionally type the purchase price.'],
      },
    ],
  },
  {
    id: 'customers',
    title: 'Customers',
    what: [
      'Customers are all registered users of the site: when they signed up, when they last logged in, how much they spent and which tier they have.',
      'A customer status is the team\'s flag (e.g. Good customer, Disputed). It shows next to the customer on all their orders and offers. A red status means a disputed customer.',
    ],
    tasks: [
      {
        title: 'Mark a customer',
        steps: ['Users → open the customer, or open any of their orders.', 'Under About the customer pick a status and type a note about the customer.', 'Click Save customer.'],
      },
      {
        title: 'Help a customer who forgot the password',
        steps: ['Users → open the customer → Send password reset email.', 'The customer gets a six-digit code and a link, types the code on the site and picks a new password.'],
      },
      { title: 'Give a customer a tier or an avatar by hand', steps: ['Users → open the customer.', 'Pick the discount tier or the avatar and save.'] },
    ],
    notes: ['The note about the customer is the same on all their orders. The order note is for that order only.'],
  },
  {
    id: 'discounts',
    title: 'Discounts: tiers and promo codes',
    what: [
      'A tier is a lasting discount of a customer (e.g. Bronze 5%, Silver 10%). The customer gets it by spending a set amount, or you give it by hand.',
      'A promo code is typed by the customer in the cart. It works only between its dates.',
    ],
    tasks: [
      {
        title: 'Set up the tiers',
        steps: [
          'Settings → Discount tiers.',
          'For each tier type the name, the discount in % and the spending in KM it starts from.',
          'If a tier should hold only for some categories, click Pick categories and tick them. One tick on a main group covers all its subcategories. The search finds a category fast.',
          'Same discount for all sets one percent on all picked categories.',
          'Save Settings.',
        ],
      },
      { title: 'Make a promo code', steps: ['Promo Codes → New promo code.', 'Type the code, the discount and the dates, then save.'] },
      {
        title: 'See what a code brought',
        steps: ['Promo Codes → Statistics, pick the period.', 'You see how often the code was used, how much customers saved and the revenue.', 'A click on the number of uses opens those orders.'],
      },
    ],
    notes: [
      'On a product already on sale the customer gets the better of the two: a 10% sale with a 15% tier gives 15%, not 25%.',
      'A tier given by hand stays. Spending can only raise it.',
    ],
  },
  {
    id: 'newsletter',
    title: 'Subscribers and the newsletter',
    what: [
      'Subscribers are people who signed up for the newsletter themselves (in the footer of the site or in the card that pops up). Not all registered customers.',
      'A logged in customer who has not answered yet gets a window: Do you want e-mails about sales and new products? Yes puts them among the subscribers (and on the Zoho list), No takes them off. The answer shows in Users → the customer (Shop e-mails) and the customer changes it in their profile.',
      'A customer who says Yes before their first order gets the code DOBRODOSLI5 for 5% off the first order, on the screen and by e-mail. It works once and only on the first order.',
      'The newsletter is written in the admin and sent by Zoho Campaigns, which adds the unsubscribe link and counts the opens.',
    ],
    tasks: [
      {
        title: 'Send a newsletter',
        steps: [
          'Subscribers → New campaign.',
          'Choose the recipients: Everyone on the Zoho list, or Only the subscribers ticked in the table (tick them first).',
          'Type the subject and the text.',
          'Click Send a test to me. It goes only to the test list, marked [TEST]. Check it in your mailbox.',
          'Click Send to all or Send to the ticked ones. Read the question (it says to whom and how many), then confirm.',
        ],
      },
      { title: 'Add a subscriber by hand', steps: ['Subscribers → Add subscriber.', 'Type the e-mail. It goes into the shop and onto the Zoho list.'] },
    ],
    notes: [
      'If Everyone is chosen, the e-mail goes to EVERYONE. For a few people, tick them in the table first and check the number before sending.',
      'Zoho is connected once in Settings → Zoho Campaigns. If the connection breaks, click Connect there again.',
      'A campaign that failed has a red line with the reason (e.g. the sender is not verified in Zoho).',
    ],
  },
  {
    id: 'email-list',
    title: 'E-mail list (all customers for CC/Bcc)',
    what: [
      'Settings → E-mail list has every e-mail address of the shop exactly once: the registered customers and everyone who ever ordered.',
      'The addresses are in groups of 100. New addresses join at the end by themselves.',
    ],
    tasks: [
      {
        title: 'E-mail all customers (e.g. Black Friday)',
        steps: [
          'Open Settings → E-mail list.',
          'Click Copy on Group 1. The group turns green.',
          'In Gmail or Outlook open a new e-mail, click Bcc and paste (Ctrl+V). All 100 addresses are added.',
          'Write the subject and the text and send.',
          'Do the same for Group 2, 3… The green groups are already sent.',
        ],
      },
    ],
    notes: [
      'Always paste into Bcc, not into To or CC. In Bcc the customers do not see each other.',
      'The green marks are kept only in this browser. Clear the marks starts again.',
      'The shop does not send these e-mails. You send them from your own mailbox.',
    ],
  },
  {
    id: 'blog-pages',
    title: 'Blog, info pages and the menu',
    what: [
      'The blog is the WordPress site blog.3dpartshop.com. Posts are written in the admin under Blog, and the home page of the site shows the latest ones.',
      'Info pages are pages such as Delivery or Terms (address /info/…).',
      'The Menu (Settings → Menu) is the main menu at the top of the site.',
    ],
    tasks: [
      {
        title: 'Write a blog post',
        steps: ['Blog → New post.', 'Type the title, the text and a short description, add the featured image (Upload a picture) and pick categories.', 'Save draft keeps it hidden. Publish puts it on the blog.'],
      },
      {
        title: 'Make an info page',
        steps: [
          'Info pages → new page.',
          'Type the title, the address and the text. Switch on Published and choose whether it goes into the footer.',
          'Picture on top (optional): in Picture at the top of the page pick the desktop image (2880 x 1080) and the phone image (1080 x 1680).',
          'Save page. The picture also shows in Settings → Page images, where an info page can be picked too.',
        ],
      },
    ],
    notes: [
      'The blog is connected once in Settings → Blog (WordPress) with a WordPress user and password. If a post cannot be saved, the message says to check the connection. The text stays in the editor, nothing is lost.',
    ],
  },
  {
    id: 'site-look',
    title: 'How the site looks',
    what: [
      'All of this is in Settings, each in its own item of the menu on the left:',
      'Top banner: a line of text at the very top of the site, e.g. a sale announcement. Empty means none.',
      'Home slider: the big slides on the home page. An image slide is a finished picture for desktop and phone. A content slide is drawn by the site from a title, text, button and a product picture.',
      'Home tiles: the two tiles under the slider (3D filaments and 3D printers): picture, title, text, button and link.',
      'Page images: a banner above the products of a chosen page (a category, all products, the product page).',
      'Ribbons: labels on the product card (New, Best seller…). Avatars: pictures customers pick for their profile. Social media: the links in the footer.',
    ],
    tasks: [
      {
        title: 'Change a picture or a text on the home page',
        steps: ['Settings → Home slider (or Home tiles).', 'Change the picture, text or link. The preview shows it at once.', 'Save Settings. The site shows it within 5 minutes.'],
      },
    ],
  },
  {
    id: 'company',
    title: 'Company details, delivery and site refresh',
    what: [
      'Company details: e-mail, phone, address, JIB and bank account. They show on the site and on the proforma.',
      'Delivery: the couriers the customer picks at the checkout (logo, name, price and description) and free delivery over a limit.',
      'Site refresh (at the bottom of Company details): the site picks up the admin\'s changes within 5 minutes. Refresh the site now tells it at once.',
    ],
    tasks: [
      {
        title: 'Add a courier',
        steps: [
          'Settings → Delivery → Add courier.',
          'Add the logo, type the name (e.g. BH Pošta), the price and the description for the customer (e.g. how many days it takes).',
          'Order the couriers with the arrows. The first one is picked for the customer in advance.',
          'Save Settings.',
        ],
      },
      {
        title: 'Free delivery over a limit',
        steps: [
          'Settings → Delivery.',
          'Switch on Free delivery over a limit and type from which amount (the products price).',
          'Save. Switched off means the delivery is paid (except with a courier that has its own limit).',
        ],
      },
      {
        title: 'Own limit for one courier',
        steps: [
          'Settings → Delivery, type Free from (KM) on the courier.',
          'With that courier the delivery is free from that amount, whatever the shop limit and switch say.',
          'Empty: the shop limit applies to that courier (or it is always paid when the switch is off). Save Settings.',
          'For a courier that is never free, switch off its Can be free. The site then says nothing about free delivery for it.',
        ],
      },
    ],
    notes: [
      'A courier with Offered on the site off is not offered. With no courier the customer does not pick and pays one delivery price.',
      'The picked courier shows on the order (Details → Shipping) and in the order e-mails.',
      'Without a bank account the proforma cannot be sent.',
      'The Secret field must be the same as REVALIDATE_SECRET on the site\'s hosting. Do not change it without agreeing first.',
    ],
  },
  {
    id: 'analytics',
    title: 'Analytics',
    what: [
      'Analytics → Sales and orders: sales by day, top products and customers. Filters by category, manufacturer and customer.',
      'Analytics → Google Analytics: visits to the site, where people come from, which pages they look at, devices and purchases.',
      'An order counts as sold only once it is shipped or ready for pickup.',
      'Revenue: products with VAT, after every discount (tier, order discount, rabat). The delivery is not in the revenue; it is counted apart.',
      'Shipping charged: what customers paid for delivery. Shipping cost: what we paid the courier. A typed-in courier payment is used when there is one, otherwise the per-order estimate from Settings.',
      'Purchase cost: the current purchase price from Products, not the one on the day of the order. Products without a purchase price are listed apart and no profit is counted for them.',
      'Profit = revenue + shipping charged − shipping cost − purchase cost.',
    ],
    tasks: [
      {
        title: 'See the orders behind a figure',
        steps: [
          'Pick the period at the top (from – to) and, if needed, a filter: category, manufacturer or customer.',
          'Click a figure (e.g. Revenue or Orders). The list of orders behind it opens.',
          'Clicking an order number opens that order in a new tab.',
          'An order with the blue Proforma tag is counted by the proforma sent (its prices and rabats), not by the order.',
        ],
      },
    ],
    notes: [
      'With a category or manufacturer filter only those lines count, and each order carries its share of the delivery. Hand-typed proforma lines (no product) count only without a filter.',
      'Google Analytics is connected once in Settings → Google Analytics (Property ID and the JSON key of a Google Cloud service account). If the check fails, the message says why.',
    ],
  },
  {
    id: 'assistant',
    title: 'Chat assistant on the site',
    what: [
      'The Ask the assistant button at the bottom right of the site is an AI assistant. It answers only about 3D printing and the shop\'s products and sends the customer to the support when it does not know.',
      'Asked for the cheapest or the most expensive product (e.g. the cheapest PETG), it orders all matching products by the price the customer pays (sale prices too) and names the first.',
    ],
    tasks: [{ title: 'Switch the chat on or off', steps: ['Settings → Chat assistant.', 'Switch Show the chat on the site on or off and save.'] }],
    notes: [
      'Daily spending limit: when the chat spends that much in a day, it hides until tomorrow and the admin shows a notice.',
      'When the AI account runs out of money, the chat disappears from the site by itself.',
    ],
  },
  {
    id: 'employees',
    title: 'Employees and access',
    what: ['Employees are the team\'s accounts. The owner chooses for each what they may see and change.'],
    tasks: [
      {
        title: 'Give an employee access',
        steps: ['Employees → open the employee → edit.', 'For each part choose No access, View or View and edit.', 'Save. The employee sees the change after logging in again.'],
      },
    ],
    notes: ['Accounts marked Full access belong to the owners and are not changed there.'],
  },
  {
    id: 'website',
    title: 'What the customer sees on the site',
    what: [
      'Filters: on a computer they are on the left, closed at first so more products fit in a row. The blue Filteri tab on the left edge opens them. On a phone the Filteri button is above the products.',
      'Newsletter card: after 20 seconds or half the page the customer is offered the newsletter. Closed, it does not come back for 30 days.',
      'The cart shows how much is missing for free delivery (only when free delivery is on). Its recommendations come from Product groups.',
      'At the checkout the customer picks the courier. The delivery price and the total follow the pick at once.',
      'Companies that order on the site pay by bank transfer. Their order arrives in Offers and you send them a proforma.',
    ],
  },
  {
    id: 'claude-chrome',
    title: 'Claude extension for Chrome',
    what: [
      'Claude in Chrome is an assistant that works in your browser: you get a ready text (prompt), paste it, and Claude clicks through the admin and does the job.',
      'You need Google Chrome on a computer (it does not work on phones) and a Claude account with a paid plan.',
      'The extension: https://chromewebstore.google.com/detail/claude/fcoeoabgfenejglbffodgkkbkcdhcgfn',
    ],
    tasks: [
      {
        title: 'Install the extension',
        steps: [
          'Open Google Chrome on your computer.',
          'Open the link: https://chromewebstore.google.com/detail/claude/fcoeoabgfenejglbffodgkkbkcdhcgfn (the publisher is Anthropic).',
          'Click Add to Chrome, then Add extension.',
          'Top right, click the puzzle icon (Extensions) and the pin next to Claude, so its icon stays in the bar.',
          'Click the Claude icon and sign in with your Claude account.',
        ],
      },
      {
        title: 'Run a prompt you got in the admin',
        steps: [
          'Open the admin (https://admin.3dpartshop.com) and sign in.',
          'Click the Claude icon top right. A chat panel opens at the side.',
          'Paste the prompt you got and send it.',
          'When Claude asks whether it may work on the page, allow it for admin.3dpartshop.com only.',
          'Watch what it does. When it is done, check the result and click Save if it has not.',
        ],
      },
    ],
    notes: [
      'Do not type passwords or card details to Claude. Sign in to the admin yourself.',
      'You can stop it any time with the Stop button in the Claude panel.',
      'If the icon is missing: Chrome menu (three dots) → Extensions → Manage extensions and check that Claude is on.',
    ],
  },
  {
    id: 'problems',
    title: 'When something does not work',
    what: ['The usual things and what to do:'],
    notes: [
      'A change does not show on the site: wait 5 minutes. If it is urgent: Settings → Company details → Refresh the site now. Open the site with Ctrl+Shift+R (Mac: Cmd+Shift+R).',
      'The proforma cannot be sent: check that Settings → Company details has the bank account and that the offer has the customer\'s e-mail.',
      'The proforma has the wrong products: click Fill again from the order.',
      'A company\'s order is not in All orders: companies are in Offers. All orders shows them only with Show companies on.',
      'The newsletter was not sent: the red line under the campaign says why. Usually Connect again in Settings → Zoho Campaigns.',
      'The blog does not save a post: Settings → Blog (WordPress) → Check the connection.',
      'The stock does not add up: Warehouse → History shows every change.',
      'None of these: write down what you clicked and what the screen said (a screenshot is best) and send it.',
    ],
  },
]

export const GUIDE: Record<Language, GuideSection[]> = { sr, en }
