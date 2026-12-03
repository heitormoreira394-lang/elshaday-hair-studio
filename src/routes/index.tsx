import { createFileRoute } from "@tanstack/react-router";
import {
  Clock,
  Droplets,
  Hand,
  MapPin,
  MessageCircle,
  Phone,
  Scissors,
  Sparkles,
  Star,
  WandSparkles,
} from "lucide-react";
import studioCss from "./studio.css?url";

const title = "Studiohair Elshaday | Salão de beleza em Tatuí";
const description =
  "Salão de beleza, barbearia, estética e micropigmentação no Centro de Tatuí, SP. Consulte serviços e agende pelo WhatsApp.";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
    links: [{ rel: "stylesheet", href: studioCss }],
  }),
});

const services = [
  {
    name: "Cabelo & cor",
    icon: Scissors,
    items: "Cortes, penteados, luzes, reflexos, morena iluminada e alisamento japonês.",
  },
  {
    name: "Barbearia & corte infantil",
    icon: Scissors,
    items: "Cortes masculinos, barba e cortes para crianças.",
  },
  { name: "Tranças", icon: Sparkles, items: "Tranças nagô, box braids e outros estilos." },
  {
    name: "Olhar & maquiagem",
    icon: WandSparkles,
    items:
      "Design e micropigmentação de sobrancelhas, extensão de cílios, maquiagem e maquiagem permanente.",
  },
  {
    name: "Estética & pele",
    icon: Droplets,
    items:
      "Dermaplaning, limpeza de pele com peeling de diamante, tratamentos para acne, massagem e depilação facial e com cera.",
  },
  { name: "Mãos & pés", icon: Hand, items: "Manicure, pedicure e unhas acrílicas." },
];

const reviews = [
  "Profissional de primeira Ótimo atendimento e agilidade Ambiente top!",
  "Esse lugar nos mostra claramente a presença de Deus em casa detalhe do salão",
  "Muito bom o trabalho preço justos gente boa",
];

const location = "Studiohair Elshaday, Rua Coronel Bento Pires, 399, Tatuí, SP";
const maps = "https://www.google.com/maps";
const listing = maps + "/search/?api=1&query=" + encodeURIComponent(location);
const directions = maps + "/dir/?api=1&destination=" + encodeURIComponent(location);

function booking(service?: string) {
  const message = service
    ? `Olá! Gostaria de saber mais sobre ${service} e consultar os horários disponíveis.`
    : "Olá! Gostaria de agendar um horário no Studiohair Elshaday.";
  return "https://wa.me/5515998057362?text=" + encodeURIComponent(message);
}

function Brand() {
  return (
    <a className="studio-brand" href="#inicio" aria-label="Studiohair Elshaday, início">
      <span className="studio-symbol" aria-hidden="true">
        ✦
      </span>
      <span>
        <small>STUDIOHAIR</small>
        <strong>Elshaday</strong>
      </span>
    </a>
  );
}

function Index() {
  return (
    <div className="studio" id="inicio">
      <a className="studio-skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <header className="studio-header">
        <div className="studio-wrap studio-nav">
          <Brand />
          <nav aria-label="Navegação principal">
            <a href="#servicos">Serviços</a>
            <a href="#avaliacoes">Avaliações</a>
            <a href="#localizacao">Localização</a>
          </nav>
          <a className="studio-button studio-button-outline" href={booking()}>
            <MessageCircle size={17} aria-hidden="true" /> Agendar
          </a>
        </div>
      </header>
      <main id="conteudo">
        <section className="studio-hero" aria-labelledby="hero-title">
          <div className="studio-wrap studio-hero-grid">
            <div className="studio-hero-copy">
              <p className="studio-kicker">BELEZA & ESTÉTICA EM TATUÍ</p>
              <h1 id="hero-title">
                Beleza do
                <br />
                seu <em>jeito.</em>
              </h1>
              <p>
                Salão de beleza, barbearia e micropigmentação no coração de Tatuí. Do corte ao
                cuidado com a pele, escolha o serviço que combina com você.
              </p>
              <div className="studio-actions">
                <a className="studio-button" href={booking()}>
                  <MessageCircle size={19} aria-hidden="true" /> Agendar pelo WhatsApp
                </a>
                <a className="studio-text-link" href="#servicos">
                  Ver serviços
                </a>
              </div>
            </div>
            <figure className="studio-photo">
              <img
                src="/elshaday.webp"
                alt="Cabelo longo ondulado com mechas em tons de caramelo"
                fetchPriority="high"
              />
              <figcaption>Imagem ilustrativa</figcaption>
            </figure>
          </div>
        </section>
        <div className="studio-strip">
          <div className="studio-wrap">
            <a href="#avaliacoes">
              <Star aria-hidden="true" size={18} fill="currentColor" />{" "}
              <strong>4,9 no Google</strong> <span>· 254 avaliações</span>
            </a>
            <a href="#localizacao">
              <MapPin aria-hidden="true" size={18} /> <strong>Centro, Tatuí – SP</strong>
            </a>
          </div>
        </div>
        <section id="servicos" className="studio-wrap studio-section">
          <p className="studio-kicker">SERVIÇOS</p>
          <h2>O que vamos fazer hoje?</h2>
          <div className="studio-services">
            {services.map(({ name, icon: Icon, items }) => (
              <article className="studio-card" key={name}>
                <Icon
                  className="studio-card-icon"
                  size={24}
                  strokeWidth={1.55}
                  aria-hidden="true"
                />
                <h3>{name}</h3>
                <p>{items}</p>
                <a
                  className="studio-text-link"
                  href={booking(name)}
                  aria-label={`Consultar ${name} pelo WhatsApp`}
                >
                  Consultar horários
                </a>
              </article>
            ))}
          </div>
        </section>
        <section id="avaliacoes" className="studio-reviews">
          <div className="studio-wrap studio-section">
            <p className="studio-kicker">AVALIAÇÕES NO GOOGLE</p>
            <h2>Quem já passou por aqui</h2>
            <div className="studio-review-grid">
              {reviews.map((review) => (
                <blockquote key={review}>
                  <span aria-hidden="true">“</span>
                  <p>{review}</p>
                </blockquote>
              ))}
            </div>
            <a className="studio-text-link" href={listing}>
              Ver perfil no Google Maps
            </a>
          </div>
        </section>
        <section id="localizacao" className="studio-wrap studio-section studio-contact">
          <div>
            <p className="studio-kicker">LOCALIZAÇÃO E CONTATO</p>
            <h2>Visite o Elshaday</h2>
            <p>
              <MapPin size={20} aria-hidden="true" />{" "}
              <span>
                Rua Coronel Bento Pires, 399 – Centro
                <br />
                Tatuí – SP, 18270-190
              </span>
            </p>
            <p>
              <Clock size={20} aria-hidden="true" /> Confira os horários pelo WhatsApp.
            </p>
            <p>
              <Phone size={20} aria-hidden="true" />{" "}
              <a href="tel:+5515998057362">(15) 99805-7362</a>
            </p>
            <div className="studio-actions">
              <a className="studio-button" href={directions}>
                Traçar rota
              </a>
              <a className="studio-text-link" href={booking()}>
                Chamar no WhatsApp
              </a>
            </div>
          </div>
          <iframe
            title="Mapa do Studiohair Elshaday em Tatuí"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={maps + "?q=" + encodeURIComponent(location) + "&output=embed"}
          />
        </section>
      </main>
      <footer>
        <div className="studio-wrap studio-footer">
          <Brand />
          <span>Salão de beleza, barbearia e estética em Tatuí.</span>
        </div>
      </footer>
    </div>
  );
}
