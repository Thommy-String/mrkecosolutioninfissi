import CategoryCard from '../../components/CategoryCard';
import CategoryGrid from '../../components/CategoryGrid';
import MainCategories from '../../components/MainCategories.jsx';
import MainHero from '../../components/MainHero';
import DirectFromFactory from '../../components/DirectFromFactory';
import {
  HERO_CONTENT,
  MACRO_CATEGORIES,
  FEATURED_CATEGORY_CARDS,
  GRID_CATEGORY_CARDS,
} from '../../content/homepage';

export default function HomePage() {
  return (
    <>
      <MainHero {...HERO_CONTENT} />
      <MainCategories items={MACRO_CATEGORIES} />
      {FEATURED_CATEGORY_CARDS.map((card) => (
        <CategoryCard key={card.title} {...card} />
      ))}
      <DirectFromFactory />
      <CategoryGrid cards={GRID_CATEGORY_CARDS} />
    </>
  );
}
