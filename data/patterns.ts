import type { Pattern } from "@/types/pattern";

export const patterns: Pattern[] = [
  {
    slug: "singleton",
    name: "Singleton",
    summary: "Garantir une seule instance d’une classe.",
    category: "creational",
    problem:
      "Plusieurs parties de l’application doivent partager le même objet.",
    principle:
      "Le constructeur est privé et une méthode statique retourne toujours la même instance.",
    codeExample: `class Config {
  private static instance: Config;
  private constructor() {}

  static getInstance(): Config {
    Config.instance ??= new Config();
    return Config.instance;
  }
}`,
    pros: ["Une seule instance partagée", "Création à la demande"],
    cons: ["Introduit un état global", "Complique les tests"],
    useCases: ["Configuration", "Journalisation"],
  },
  {
    slug: "factory-method",
    name: "Factory Method",
    summary: "Déléguer la création d’un objet à des sous-classes.",
    category: "creational",
    problem:
      "Le code dépend directement des classes concrètes qu’il instancie.",
    principle:
      "Une méthode abstraite crée l’objet et chaque sous-classe choisit son type.",
    codeExample: `interface Notification {
  send(message: string): void;
}

class EmailNotification implements Notification {
  send(message: string) {
    console.log("Email: " + message);
  }
}

abstract class Notifier {
  abstract create(): Notification;

  notify(message: string) {
    this.create().send(message);
  }
}

class EmailNotifier extends Notifier {
  create() {
    return new EmailNotification();
  }
}`,
    pros: ["Réduit le couplage", "Facile à étendre"],
    cons: ["Ajoute des classes"],
    useCases: ["Notifications", "Export de documents"],
  },
  {
    slug: "adapter",
    name: "Adapter",
    summary: "Faire collaborer des interfaces incompatibles.",
    category: "structural",
    problem:
      "Une bibliothèque existante n’a pas l’interface attendue par le code.",
    principle:
      "Une classe intermédiaire traduit les appels vers la bibliothèque.",
    codeExample: `interface Payment {
  pay(amount: number): void;
}

class LegacyGateway {
  makePayment(cents: number) {
    console.log(cents);
  }
}

class GatewayAdapter implements Payment {
  constructor(private gateway: LegacyGateway) {}

  pay(amount: number) {
    this.gateway.makePayment(amount * 100);
  }
}`,
    pros: ["Réutilise le code existant", "Isole la conversion"],
    cons: ["Ajoute une couche"],
    useCases: ["API tierces", "Migration de code"],
  },
  {
    slug: "decorator",
    name: "Decorator",
    summary: "Ajouter des comportements à un objet sans le modifier.",
    category: "structural",
    problem:
      "Créer une sous-classe pour chaque combinaison d’options devient ingérable.",
    principle:
      "Un objet enveloppe un autre, garde la même interface et ajoute son comportement.",
    codeExample: `interface Coffee {
  cost(): number;
}

class Espresso implements Coffee {
  cost() {
    return 10;
  }
}

class Milk implements Coffee {
  constructor(private coffee: Coffee) {}

  cost() {
    return this.coffee.cost() + 3;
  }
}`,
    pros: [
      "Comportements combinables",
      "Pas de modification de la classe d’origine",
    ],
    cons: ["Beaucoup de petits objets", "Débogage plus difficile"],
    useCases: ["Middlewares", "Options d’un produit"],
  },
  {
    slug: "observer",
    name: "Observer",
    summary: "Notifier automatiquement les abonnés d’un changement.",
    category: "behavioral",
    problem:
      "Plusieurs objets doivent réagir à un événement sans être fortement liés.",
    principle:
      "Un sujet garde une liste d’abonnés et les prévient à chaque événement.",
    codeExample: `type Listener = (message: string) => void;

class Newsletter {
  private listeners: Listener[] = [];

  subscribe(listener: Listener) {
    this.listeners.push(listener);
  }

  publish(message: string) {
    this.listeners.forEach((listener) => listener(message));
  }
}`,
    pros: ["Couplage faible", "Abonnements dynamiques"],
    cons: ["Flux parfois difficile à suivre", "Risque de fuite mémoire"],
    useCases: ["Événements d’interface", "Notifications"],
  },
  {
    slug: "strategy",
    name: "Strategy",
    summary: "Changer d’algorithme à l’exécution.",
    category: "behavioral",
    problem:
      "Une classe accumule les conditions pour gérer plusieurs variantes d’un calcul.",
    principle: "Chaque algorithme est isolé derrière une même interface.",
    codeExample: `type ShippingStrategy = (weight: number) => number;

const standard: ShippingStrategy = (weight) => weight * 2;
const express: ShippingStrategy = (weight) => weight * 5;

function getShippingCost(weight: number, strategy: ShippingStrategy) {
  return strategy(weight);
}`,
    pros: ["Supprime les conditions", "Algorithmes testables séparément"],
    cons: ["Le client doit choisir la stratégie"],
    useCases: ["Paiement", "Tri", "Frais de livraison"],
  },
];
