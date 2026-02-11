
import { Room } from './types';

/** 
 * CONFIGURAÇÃO GERAL DA POUSADA
 */
export const POUSADA_CONFIG = {
  name: "Chalé Lumos Experience",
  whatsappNumber: "5541999030142", 
  address: "Rua Demétrio Elias Djazi, 100, Guaratuba - PR, CEP 83280-000",
  currency: "R$",
  instagramUrl: "https://www.instagram.com/lumos_xcwb/",
  // Substitua pelo caminho real da sua imagem ou use a imagem fornecida
  logoUrl: "https://i.ibb.co/LzN2LpL/lumos-logo.png", // Placeholder da logo enviada
  slogan: "Onde cada noite é uma aventura mágica."
};

/**
 * LISTA DE ACOMODAÇÕES
 */
export const ROOMS: Room[] = [
  {
    id: "1",
    name: "Chalé Master Lumos",
    description: "Uma experiência única de imersão na natureza com todo o conforto moderno. Deck privativo com vista privilegiada e interior aconchegante.",
    pricePerNight: 450,
    maxGuests: 2,
    images: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80"
    ],
    amenities: ["Wi-Fi", "Ar Condicionado", "Cozinha Completa", "Vista Panorâmica", "Frigobar"],
    cleaningFee: 80
  },
  {
    id: "2",
    name: "Chalé Experience Família",
    description: "Espaço amplo projetado para momentos inesquecíveis em família ou com amigos, mantendo a privacidade e o charme rústico.",
    pricePerNight: 650,
    maxGuests: 4,
    images: [
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80"
    ],
    amenities: ["Cozinha Gourmet", "Rede de Descanso", "Wi-Fi", "Ar Condicionado", "Smart TV"],
    cleaningFee: 120
  },
  {
    id: "3",
    name: "Canaã Suíte",
    description: "Conforto e simplicidade em harmonia com o ambiente. Acesso direto às áreas de lazer e jardins.",
    pricePerNight: 280,
    maxGuests: 2,
    images: [
      "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80"
    ],
    amenities: ["Wi-Fi", "Ar Condicionado", "Frigobar", "Banheiro Privativo"],
    cleaningFee: 50
  }
];
