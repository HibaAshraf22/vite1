import './App.css'

import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import InputBase from '@mui/material/InputBase'
import Button from '@mui/material/Button'
import SearchIcon from '@mui/icons-material/Search'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined'
import AccountCircleIcon from '@mui/icons-material/AccountCircle'

const images = {
  'hair accessories':
    'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80',
  'Hair clips':
    '/images/hair-clip.jpg',
  Scrunchies:
    '/images/hair-scrunchies.jpg',
  'Hair tools':
    'https://images.unsplash.com/photo-1522338140262-f46f5913618a?auto=format&fit=crop&w=600&q=80',
  'makeup products':
    'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80',
  Lipsticks:
    'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80',
  Foundation:
    'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80',
  'Eye palettes':
    'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=80',
  'skincare products':
    'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80',
  Moisturizers:
    '/images/moisturizer.jpg',
  'Face wash':
    'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=600&q=80',
  Serums:
    'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80',
  'home appliances':
    'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=600&q=80',
  Blenders:
    'https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=600&q=80',
  Kettles:
    'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=600&q=80',
  'Air fryers':
    'https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=600&q=80',
  'women clothes':
    'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80',
  Dresses:
    'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80',
  Tops:
    'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=600&q=80',
  Handbags:
    'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80',
  'men clothes':
    'https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=600&q=80',
  Shirts:
    'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=600&q=80',
  Jeans:
    'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=600&q=80',
  Shoes:
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80',
  'kids clothes':
    'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=600&q=80',
  Outfits:
    'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=600&q=80',
  'School bags':
    '/images/bags.jpg',
  'mobile phones':
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80',
  Smartphones:
    '/images/iphones.jpg',
  Chargers:
    'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=600&q=80',
  Covers:
    'https://images.unsplash.com/photo-1603313011101-320f26a4f6f6?auto=format&fit=crop&w=600&q=80',
}

const sections = [
  {
    title: 'Hair Accessories',
    image: images['hair accessories'],
    items: ['Hair clips', 'Scrunchies', 'Hair tools'],
  },
  {
    title: 'Makeup',
    image: images['makeup products'],
    items: ['Lipsticks', 'Foundation', 'Eye palettes'],
  },
  {
    title: 'Skincare',
    image: images['skincare products'],
    items: ['Moisturizers', 'Face wash', 'Serums'],
  },
  {
    title: 'Home Appliances',
    image: images['home appliances'],
    items: ['Blenders', 'Kettles', 'Air fryers'],
  },
  {
    title: 'Women Clothes',
    image: images['women clothes'],
    items: ['Dresses', 'Tops', 'Handbags'],
  },
  {
    title: 'Men Clothes',
    image: images['men clothes'],
    items: ['Shirts', 'Jeans', 'Shoes'],
  },
  {
    title: 'Kids Clothes',
    image: images['kids clothes'],
    items: ['Outfits', 'School bags', 'Shoes'],
  },
  {
    title: 'Mobiles',
    image: images['mobile phones'],
    items: ['Smartphones', 'Chargers', 'Covers'],
  },
]

export default function App() {
  return (
    <Box className="page">
      <AppBar position="static" elevation={0} className="appbar">
        <Toolbar className="navbar">
          <Typography className="logo" variant="h5" component="div">
            noon
          </Typography>

          <Box className="searchBox">
            <SearchIcon className="searchIcon" />
            <InputBase
              className="searchInput"
              placeholder="What are you looking for?"
              inputProps={{ 'aria-label': 'search products' }}
            />
          </Box>

          <Box className="navLinks">
            <Button startIcon={<FavoriteBorderIcon />}>Wishlist</Button>
            <Button startIcon={<ShoppingCartOutlinedIcon />}>Cart</Button>
            <Button startIcon={<AccountCircleIcon />}>Login</Button>
          </Box>
        </Toolbar>
      </AppBar>

      <main>
        <section className="hero">
          <div>
            <p className="tag">Simple online shopping</p>
            <h1>Shop fashion, beauty, home and mobiles in one place</h1>
            <p>
              A short Noon-inspired landing page with clean categories and a
              bright shopping style.
            </p>
          </div>
        </section>

        <section className="categories">
          {sections.map((section) => (
            <article className="categoryBlock" key={section.title}>
              <div className="categoryMain">
                <img src={section.image} alt={section.title} />
                <h2>{section.title}</h2>
              </div>

              <div className="miniCards">
                {section.items.map((item) => (
                  <div className="miniCard" key={item}>
                    <img src={images[item] || section.image} alt={item} />
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </section>
      </main>

      <footer className="footer">
        <div>
          <strong>We're always here to help</strong>
          <p>Reach us through email, phone, or social media.</p>
        </div>
        <div className="footerLinks">
          <a href="#about">About</a>
          <a href="#help">Help</a>
          <a href="#returns">Returns</a>
          <a href="#contact">Contact</a>
        </div>
      </footer>
    </Box>
  )
}
