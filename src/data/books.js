const books = [
  {
    id: 1,
    title: "L'Étranger",
    author: "Albert Camus",
    year: 1942,
    category: "Philosophie",
    image: "https://covers.openlibrary.org/b/id/8231996-L.jpg",
    price: 12.99,
    description:
      "Meursault, un homme détaché et indifférent au monde, vit à Alger une existence monotone. Après la mort de sa mère, il commet un meurtre sans réelle motivation. Le roman explore l'absurdité de la condition humaine, l'indifférence du monde et la difficulté de l'homme à trouver un sens à son existence."
  },
  {
    id: 2,
    title: "Le Petit Prince",
    author: "Antoine de Saint-Exupéry",
    year: 1943,
    category: "Conte",
    image: "https://covers.openlibrary.org/b/id/10521240-L.jpg",
    price: 9.99,
    description:
      "À travers la rencontre d'un aviateur et d'un petit prince venu d'une autre planète, ce conte poétique aborde des thèmes universels tels que l'amitié, l'amour, la solitude et le sens de la vie. Une œuvre intemporelle qui invite à voir le monde avec le cœur plutôt qu'avec les yeux."
  },
  {
    id: 3,
    title: "Les Misérables",
    author: "Victor Hugo",
    year: 1862,
    category: "Classique",
    image: "https://covers.openlibrary.org/b/id/7222246-L.jpg",
    price: 19.99,
    description:
      "Jean Valjean, ancien forçat, tente de se racheter et de mener une vie honnête malgré la traque incessante de l'inspecteur Javert. Ce roman monumental dépeint les injustices sociales, la misère, la rédemption et la lutte entre le bien et le mal dans la France du XIXe siècle."
  },
  {
    id: 4,
    title: "Madame Bovary",
    author: "Gustave Flaubert",
    year: 1857,
    category: "Classique",
    image: "https://covers.openlibrary.org/b/id/7222161-L.jpg",
    price: 11.99,
    description:
      "Emma Bovary rêve d'une vie passionnée et luxueuse loin de la banalité de son mariage. Insatisfaite, elle cherche l'évasion dans l'adultère et les dépenses excessives. Ce roman analyse les désillusions romantiques et la condition féminine dans la société bourgeoise."
  },
  {
    id: 5,
    title: "Candide",
    author: "Voltaire",
    year: 1759,
    category: "Philosophie",
    image: "https://covers.openlibrary.org/b/id/7222251-L.jpg",
    price: 8.99,
    description:
      "Candide, jeune homme naïf, parcourt le monde et subit de nombreuses épreuves. À travers ce conte philosophique, Voltaire critique l'optimisme aveugle et dénonces les injustices, les guerres et les abus de pouvoir."
  },
  {
    id: 6,
    title: "La Peste",
    author: "Albert Camus",
    year: 1947,
    category: "Roman",
    image: "https://covers.openlibrary.org/b/id/8235116-L.jpg",
    price: 14.99,
    description:
      "Dans la ville d'Oran frappée par une épidémie de peste, les habitants doivent faire face à l'isolement, à la peur et à la mort. Camus utilise cette catastrophe pour réfléchir à la solidarité humaine et à la résistance face à l'absurde."
  },
  {
    id: 7,
    title: "Bel-Ami",
    author: "Guy de Maupassant",
    year: 1885,
    category: "Roman",
    image: "https://covers.openlibrary.org/b/id/7222241-L.jpg",
    price: 10.99,
    description:
      "Georges Duroy, ambitieux et manipulateur, gravit les échelons de la société parisienne grâce à son charme et ses relations. Le roman critique la presse, le pouvoir et l'hypocrisie sociale."
  },
  {
    id: 8,
    title: "Germinal",
    author: "Émile Zola",
    year: 1885,
    category: "Roman",
    image: "https://covers.openlibrary.org/b/id/7222167-L.jpg",
    price: 13.99,
    description:
      "Étienne Lantier découvre les conditions de vie misérables des mineurs et participe à une grève violente. Zola décrit avec réalisme la lutte ouvrière et les inégalités sociales."
  },
  {
    id: 9,
    title: "Le Rouge et le Noir",
    author: "Stendhal",
    year: 1830,
    category: "Classique",
    image: "https://covers.openlibrary.org/b/id/7222163-L.jpg",
    price: 12.99,
    description:
      "Julien Sorel, jeune homme ambitieux, tente de s'élever socialement par l'intelligence et la séduction. Le roman explore les tensions entre passion et ambition."
  },
  {
    id: 10,
    title: "L'Assommoir",
    author: "Émile Zola",
    year: 1877,
    category: "Roman",
    image: "https://covers.openlibrary.org/b/id/7222155-L.jpg",
    price: 11.99,
    description:
      "Gervaise lutte contre la misère et l'alcoolisme dans le Paris populaire. Le roman montre la dégradation sociale et morale liée à la pauvreté."
  },
  {
    id: 11,
    title: "Ensemble, c'est tout",
    author: "Anna Gavalda",
    year: 2004,
    category: "Roman",
    image: "https://covers.openlibrary.org/b/id/10283566-L.jpg",
    price: 15.99,
    description:
      "Quatre personnages solitaires se rencontrent et apprennent à vivre ensemble. Une histoire touchante sur l'amitié, l'amour et la reconstruction personnelle."
  },
  {
    id: 12,
    title: "La Vie est facile, ne t'inquiète pas",
    author: "Agnès Martin-Lugand",
    year: 2015,
    category: "Roman",
    image: "https://covers.openlibrary.org/b/id/8376462-L.jpg",
    price: 16.99,
    description:
      "Une jeune femme tente de se reconstruire après un drame personnel. Un roman optimiste sur la résilience et l'espoir."
  },
  {
    id: 13,
    title: "La Nuit des temps",
    author: "René Barjavel",
    year: 1968,
    category: "Science-fiction",
    image: "https://covers.openlibrary.org/b/id/8232486-L.jpg",
    price: 12.99,
    description:
      "Une expédition scientifique découvre une civilisation disparue sous les glaces de l'Antarctique. Une histoire mêlant amour, science et tragédie."
  },
  {
    id: 14,
    title: "Le Seigneur des Anneaux",
    author: "J.R.R. Tolkien",
    year: 1954,
    category: "Fantasy",
    image: "https://covers.openlibrary.org/b/id/8231990-L.jpg",
    price: 24.99,
    description:
      "Frodon doit détruire un anneau maléfique pour sauver la Terre du Milieu. Une épopée mythique sur le courage et l'amitié."
  },
  {
    id: 15,
    title: "1984",
    author: "George Orwell",
    year: 1949,
    category: "Science-fiction",
    image: "https://covers.openlibrary.org/b/id/7222249-L.jpg",
    price: 11.99,
    description:
      "Dans un monde totalitaire, la surveillance est omniprésente. Le roman dénonces la manipulation de la vérité et la perte de liberté."
  },
  {
    id: 16,
    title: "Le Comte de Monte-Cristo",
    author: "Alexandre Dumas",
    year: 1844,
    category: "Aventure",
    image: "https://covers.openlibrary.org/b/id/7222169-L.jpg",
    price: 22.99,
    description:
      "Edmond Dantès est injustement emprisonné au château d'If pour un crime qu'il n'a pas commis. Après une évasion spectaculaire, il devient le mystérieux comte de Monte-Cristo et met en œuvre une vengeance méthodique contre ceux qui l'ont trahi. Un roman d'aventure, de justice et de rédemption."
  },
  {
    id: 17,
    title: "Notre-Dame de Paris",
    author: "Victor Hugo",
    year: 1831,
    category: "Classique",
    image: "https://covers.openlibrary.org/b/id/7222248-L.jpg",
    price: 14.99,
    description:
      "Dans le Paris médiéval, les destins de Quasimodo, Esmeralda et Frollo s'entrelacent autour de la cathédrale Notre-Dame. Le roman explore l'amour, la fatalité et l'exclusion sociale tout en rendant hommage à l'architecture gothique."
  },
  {
    id: 18,
    title: "Le Père Goriot",
    author: "Honoré de Balzac",
    year: 1835,
    category: "Classique",
    image: "https://covers.openlibrary.org/b/id/7222243-L.jpg",
    price: 10.99,
    description:
      "Pensionnaire misérable, le père Goriot se ruine par amour pour ses filles ingrates. À travers ce drame familial, Balzac peint la société parisienne et les mécanismes de l'ambition et de l'égoïsme."
  },
  {
    id: 19,
    title: "La Condition humaine",
    author: "André Malraux",
    year: 1933,
    category: "Philosophie",
    image: "https://covers.openlibrary.org/b/id/8232502-L.jpg",
    price: 13.99,
    description:
      "Dans le contexte de la révolution chinoise, plusieurs personnages affrontent la violence, la mort et le sens de l'engagement. Le roman interroge la valeur de la vie humaine face aux idéologies."
  },
  {
    id: 20,
    title: "Les Fleurs du mal",
    author: "Charles Baudelaire",
    year: 1857,
    category: "Poésie",
    image: "https://covers.openlibrary.org/b/id/7222165-L.jpg",
    price: 9.99,
    description:
      "Recueil majeur de la poésie française, Les Fleurs du mal explore la beauté, le spleen, l'amour et la décadence. Baudelaire y exprime le malaise de l'homme moderne."
  },
  {
    id: 21,
    title: "Le Parfum",
    author: "Patrick Süskind",
    year: 1985,
    category: "Roman",
    image: "https://covers.openlibrary.org/b/id/8231994-L.jpg",
    price: 14.99,
    description:
      "Jean-Baptiste Grenouille possède un odorat exceptionnel mais aucun sentiment moral. Obsédé par la création du parfum parfait, il sombre dans le crime. Un roman troublant sur l'obsession et l'identité."
  },
  {
    id: 22,
    title: "Voyage au centre de la Terre",
    author: "Jules Verne",
    year: 1864,
    category: "Science-fiction",
    image: "https://covers.openlibrary.org/b/id/7222253-L.jpg",
    price: 10.99,
    description:
      "Un savant et son neveu entreprennent une expédition extraordinaire dans les entrailles de la Terre. Jules Verne mêle science, aventure et imagination."
  },
  {
    id: 23,
    title: "Vingt mille lieues sous les mers",
    author: "Jules Verne",
    year: 1870,
    category: "Science-fiction",
    image: "https://covers.openlibrary.org/b/id/7222257-L.jpg",
    price: 12.99,
    description:
      "À bord du Nautilus, le capitaine Nemo entraîne ses passagers dans une exploration fascinante des océans. Un classique de l'aventure scientifique."
  },
  {
    id: 24,
    title: "L'Île mystérieuse",
    author: "Jules Verne",
    year: 1875,
    category: "Aventure",
    image: "https://covers.openlibrary.org/b/id/7222240-L.jpg",
    price: 13.99,
    description:
      "Cinq naufragés tentent de survivre sur une île inconnue grâce à leur ingéniosité. Un roman exaltant sur la science et la coopération humaine."
  },
  {
    id: 25,
    title: "Le Horla",
    author: "Guy de Maupassant",
    year: 1887,
    category: "Fantastique",
    image: "https://covers.openlibrary.org/b/id/8235114-L.jpg",
    price: 8.99,
    description:
      "Un homme est hanté par une présence invisible qui le pousse peu à peu vers la folie. Une œuvre majeure du fantastique psychologique."
  },
  {
    id: 26,
    title: "Antigone",
    author: "Jean Anouilh",
    year: 1944,
    category: "Théâtre",
    image: "https://covers.openlibrary.org/b/id/8232469-L.jpg",
    price: 9.99,
    description:
      "Antigone s'oppose à l'autorité du roi Créon au nom de ses convictions morales. Une tragédie moderne sur la liberté et le devoir."
  },
  {
    id: 27,
    title: "Huis Clos",
    author: "Jean-Paul Sartre",
    year: 1944,
    category: "Philosophie",
    image: "https://covers.openlibrary.org/b/id/8232478-L.jpg",
    price: 8.99,
    description:
      "Trois personnages enfermés ensemble découvrent que « l'enfer, c'est les autres ». Une pièce existentialiste sur la responsabilité et le regard d'autrui."
  },
  {
    id: 28,
    title: "La Ferme des animaux",
    author: "George Orwell",
    year: 1945,
    category: "Politique",
    image: "https://covers.openlibrary.org/b/id/7222250-L.jpg",
    price: 10.99,
    description:
      "Des animaux se révoltent contre leurs maîtres humains, mais la révolution dégénère. Une satire politique puissante sur les dérives du pouvoir."
  },
  {
    id: 29,
    title: "Le Nom de la rose",
    author: "Umberto Eco",
    year: 1980,
    category: "Policier",
    image: "https://covers.openlibrary.org/b/id/8232505-L.jpg",
    price: 16.99,
    description:
      "Dans une abbaye médiévale, une série de meurtrez mystérieux intrigue un moine érudit. Un roman mêlant enquête, histoire et philosophie."
  },
  {
    id: 30,
    title: "Da Vinci Code",
    author: "Dan Brown",
    year: 2003,
    category: "Thriller",
    image: "https://covers.openlibrary.org/b/id/7222160-L.jpg",
    price: 17.99,
    description:
      "Une enquête haletante autour de symboles religieux et de secrets historiques. Un best-seller mondial mêlant action et énigmes."
  },
  {
    id: 31,
    title: "L'Écume des jours",
    author: "Boris Vian",
    year: 1947,
    category: "Roman",
    image: "https://covers.openlibrary.org/b/id/8232484-L.jpg",
    price: 12.99,
    description:
      "Une histoire d'amour poétique et absurde dans un univers décalé. Vian explore la fragilité de la vie et du bonheur."
  },
  {
    id: 32,
    title: "Le Vieil Homme et la Mer",
    author: "Ernest Hemingway",
    year: 1952,
    category: "Roman",
    image: "https://covers.openlibrary.org/b/id/7222242-L.jpg",
    price: 9.99,
    description:
      "Un vieux pêcheur lutte contre un poisson gigantesque. Un récit simple et profond sur la persévérance et la dignité humaine."
  },
  {
    id: 33,
    title: "La Gloire de mon père",
    author: "Marcel Pagnol",
    year: 1957,
    category: "Autobiographie",
    image: "https://covers.openlibrary.org/b/id/8232481-L.jpg",
    price: 13.99,
    description:
      "Souvenirs d'enfance de Marcel Pagnol dans la Provence du début du XXe siècle. Un récit tendre et nostalgique."
  },
  {
    id: 34,
    title: "Manon Lescaut",
    author: "Abbé Prévost",
    year: 1731,
    category: "Classique",
    image: "https://covers.openlibrary.org/b/id/7222245-L.jpg",
    price: 8.99,
    description:
      "Une passion tragique entre Des Grieux et Manon. Un roman sur l'amour, la faiblesse humaine et la fatalité."
  },
  {
    id: 35,
    title: "Le Journal d'Anne Frank",
    author: "Anne Frank",
    year: 1947,
    category: "Témoignage",
    image: "https://covers.openlibrary.org/b/id/7222247-L.jpg",
    price: 11.99,
    description:
      "Le témoignage poignant d'une adolescente juive cachée pendant la Seconde Guerre mondiale. Un document historique majeur."
  },
  {
    id: 36,
    title: "La Promesse de l'aube",
    author: "Romain Gary",
    year: 1960,
    category: "Autobiographie",
    image: "https://covers.openlibrary.org/b/id/8232475-L.jpg",
    price: 14.99,
    description:
      "Romain Gary raconte son enfance et la relation fusionnelle avec sa mère. Un récit émouvant sur l'amour maternel et l'ambition."
  },
  {
    id: 37,
    title: "Le Silence de la mer",
    author: "Vercors",
    year: 1942,
    category: "Roman",
    image: "https://covers.openlibrary.org/b/id/8232479-L.jpg",
    price: 9.99,
    description:
      "Pendant l'Occupation, un officier allemand est hébergé chez des Français qui lui opposent un silence total. Un récit puissant sur la résistance morale."
  },
  {
    id: 38,
    title: "La Chartreuse de Parme",
    author: "Stendhal",
    year: 1839,
    category: "Classique",
    image: "https://covers.openlibrary.org/b/id/7222168-L.jpg",
    price: 13.99,
    description:
      "Fabrice del Dongo cherche sa voie dans une Italie marquée par les bouleversements politiques. Un roman d'apprentissage et de passion."
  },
  {
    id: 39,
    title: "Le Médecin malgré lui",
    author: "Molière",
    year: 1666,
    category: "Théâtre",
    image: "https://covers.openlibrary.org/b/id/8232466-L.jpg",
    price: 7.99,
    description:
      "Une comédie classique où un homme devient médecin contre son gré. Une satire hilarante des faux savants."
  },
  {
    id: 40,
    title: "Phèdre",
    author: "Jean Racine",
    year: 1677,
    category: "Théâtre",
    image: "https://covers.openlibrary.org/b/id/8232464-L.jpg",
    price: 8.99,
    description:
      "Phèdre est déchirée par un amour interdit. Une tragédie intense sur la passion, la culpabilité et le destin."
  }
];

export default books;
