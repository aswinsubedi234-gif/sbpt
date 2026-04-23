import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollReveal from '../components/ScrollReveal';
import Link from 'next/link';
import Image from 'next/image';
import './blog.css';

export const metadata = {
  title: 'Blog & Resources',
  description: 'Expert baking tips, pastry techniques, career advice, and industry insights from the chefs at SBPT Nepal.',
};

const blogImages = [
  '/images/hands-on-class.jpg',
  '/images/dough-kneading.jpg',
  '/images/chocolate-croissant.jpg',
  '/images/scrambled-eggs-toast.jpg',
  '/images/croissants-golden.jpg',
  '/images/graduation-ceremony.jpg',
];

const blogPosts = [
  {
    slug: 'why-professional-baking-training',
    title: 'Why Professional Baking Training Matters More Than Ever',
    excerpt: 'In an age of YouTube tutorials and home baking trends, discover why structured professional training at a dedicated institute still produces the best results.',
    category: 'Career',
    date: 'March 15, 2025',
    readTime: '5 min read',
  },
  {
    slug: 'sourdough-science',
    title: 'The Science Behind Perfect Sourdough',
    excerpt: 'Understanding fermentation, hydration ratios, and timing — the scientific principles that transform flour and water into artisan bread.',
    category: 'Techniques',
    date: 'February 28, 2025',
    readTime: '7 min read',
  },
  {
    slug: 'chocolate-tempering-guide',
    title: 'The Complete Guide to Chocolate Tempering',
    excerpt: 'Master the art of tempering chocolate for glossy, snappy results every time. A step-by-step guide from our chocolatier program.',
    category: 'Techniques',
    date: 'February 10, 2025',
    readTime: '6 min read',
  },
  {
    slug: 'starting-bakery-business-nepal',
    title: 'How to Start a Bakery Business in Nepal',
    excerpt: 'From licensing to location, equipment to menu planning — everything you need to know about launching your own bakery in Nepal.',
    category: 'Entrepreneurship',
    date: 'January 20, 2025',
    readTime: '8 min read',
  },
  {
    slug: 'french-pastry-techniques',
    title: '5 French Pastry Techniques Every Baker Should Master',
    excerpt: 'Choux, pâte brisée, lamination, crème pâtissière, and meringue — the foundational techniques that underpin world-class pastry.',
    category: 'Techniques',
    date: 'January 5, 2025',
    readTime: '6 min read',
  },
  {
    slug: 'career-paths-after-baking-school',
    title: 'Career Paths After Baking School: Where Our Graduates Work',
    excerpt: 'From 5-star hotel kitchens to their own bakery businesses — the diverse career paths open to SBPT graduates.',
    category: 'Career',
    date: 'December 18, 2024',
    readTime: '5 min read',
  },
];

export default function Blog() {
  return (
    <>
      <Navbar />
      <main className="page-enter">
        <section className="blog-hero">
          <div className="blog-hero__bg">
            <Image src="/images/mini-cake.jpg" alt="Artisan baked goods" fill sizes="100vw" style={{objectFit:'cover'}} priority />
          </div>
          <div className="blog-hero__overlay"></div>
          <div className="container blog-hero__content">
            <span className="overline">Blog &amp; Resources</span>
            <h1>From Our Kitchen to Yours</h1>
            <p>Expert tips, techniques, and insights from Nepal&apos;s premier baking school.</p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="blog-grid">
              {blogPosts.map((post, i) => (
                <ScrollReveal key={post.slug} delay={i * 80}>
                  <article className="blog-card">
                    <div className="blog-card__image">
                      <Image src={blogImages[i]} alt={post.title} fill sizes="(max-width: 768px) 100vw, 33vw" style={{objectFit:'cover'}} />
                    </div>
                    <div className="blog-card__content">
                      <div className="blog-card__meta">
                        <span className="blog-card__category">{post.category}</span>
                        <span className="blog-card__date">{post.date}</span>
                      </div>
                      <h3 className="blog-card__title">{post.title}</h3>
                      <p className="blog-card__excerpt">{post.excerpt}</p>
                      <span className="blog-card__read">{post.readTime} →</span>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
