import React, { useState, useContext, createContext, useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';
import {
  AppBar, Toolbar, Typography, Button, Grid, Card,
  CardContent, Box, IconButton, Badge, CssBaseline, Chip,
  Drawer, List, ListItem, Divider, Slider, Checkbox,
  FormControlLabel, FormGroup, Snackbar, Alert,
  ToggleButton, ToggleButtonGroup, Stack, Select, MenuItem, FormControl, SvgIcon,
  GlobalStyles, useMediaQuery // EKLENDİ: Eksik olan importlar buraya eklendi
} from '@mui/material';
import { createTheme, ThemeProvider, useTheme } from '@mui/material/styles';
import {
  ShoppingBag, Menu, Search, Close, Add, Remove,
  FilterList, DeleteOutline, Facebook, Instagram, Twitter,
  FavoriteBorder, Favorite, Visibility
} from '@mui/icons-material';

// --- KARPUZ DİLİMİ İKONU ---
const WatermelonIcon = (props) => (
    <SvgIcon {...props} viewBox="0 0 24 24">
      {/* Kabuğun dış yeşil kısmı */}
      <path d="M2 12c0 5.52 4.48 10 10 10s10-4.48 10-10H2z" fill="#2E7D32" />
  
      {/* Kabuğun iç açık yeşil kısmı */}
      <path d="M4 12c0 4.42 3.58 8 8 8s8-3.58 8-8H4z" fill="#66BB6A" />
  
      {/* Kırmızı kısım (daha parlak ve belirgin) */}
      <path d="M6 12c0 3.9 3.1 7 7 7s7-3.1 7-7H6z" fill="#FF1744" />
  
      {/* Çekirdekler */}
      <circle cx="10" cy="15" r="0.9" fill="#000" />
      <circle cx="14" cy="15" r="0.9" fill="#000" />
      <circle cx="12" cy="17" r="0.9" fill="#000" />
    </SvgIcon>
  );
  
  

// --- 1. VERİLER ---
const PRODUCTS = [
  { 
    id: 1, 
    name: 'Özgürlük Temalı Oversize Sweatshirt', 
    category: 'Sweatshirt', 
    price: 850, 
    images: [
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1572495641004-2842105222cc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1529720317453-c44a040fdcc7?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Filistin renkleriyle tasarlanmış özel koleksiyon. %100 Pamuk, rahat kesim.', 
    sizes: ['S', 'M', 'L', 'XL'], rating: 4.8, date: '2023-12-01', tag: 'Çok Satan' 
  },
  { 
    id: 2, 
    name: 'Kudüs Silüeti Minimal T-Shirt', 
    category: 'T-Shirt', 
    price: 450, 
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Minimalist tasarım, her kombine uygun.', 
    sizes: ['XS', 'S', 'M', 'L', 'XL'], rating: 4.5, date: '2023-11-15', tag: null 
  },
  { 
    id: 3, 
    name: 'Zeytin Dalı Nakışlı Polar', 
    category: 'Polar', 
    price: 1200, 
    images: [
        'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Soğuk günler için içi polarlı, sıcak tutan yapı.', 
    sizes: ['M', 'L', 'XL'], rating: 5.0, date: '2024-01-10', tag: 'Yeni Sezon' 
  },
  { 
    id: 4, 
    name: 'Direniş Ruhu Hoodie', 
    category: 'Sweatshirt', 
    price: 900, 
    images: [
      'https://images.unsplash.com/photo-1509942774463-acf339cf87d5?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Oversize kesim, sokak stili.', 
    sizes: ['S', 'M', 'L'], rating: 4.7, date: '2023-10-20', tag: null 
  },
  { 
    id: 5, 
    name: 'Gazze Motifli T-Shirt', 
    category: 'T-Shirt', 
    price: 480, 
    images: [
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Geleneksel motifler modern baskı teknolojisiyle.', 
    sizes: ['S', 'M', 'L', 'XL'], rating: 4.9, date: '2024-01-05', tag: 'Tükeniyor' 
  },
  { 
    id: 6, 
    name: 'Kefiye Desenli Dokuma Şal', 
    category: 'Aksesuar', 
    price: 350, 
    images: [
      'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Orijinal dokuma şal.', 
    sizes: ['Standart'], rating: 4.6, date: '2023-09-01', tag: null 
  }
];

// --- 2. TEMA VE STİL ---
const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#149954', contrastText: '#fff' }, // Yeşil
    secondary: { main: '#E4312b' }, // Kırmızı
    background: { default: '#0a0a0a', paper: '#161616' },
    text: { primary: '#ffffff', secondary: '#888888' },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", sans-serif',
    h3: { fontWeight: 800, letterSpacing: '-0.02em' },
    h6: { fontWeight: 600, letterSpacing: '0.02em' },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 0 } } },
    MuiCard: { styleOverrides: { root: { backgroundColor: 'transparent', backgroundImage: 'none', boxShadow: 'none' } } }
  },
  breakpoints: {
    values: { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1536, xxl: 1920 },
  },
});

// --- 3. SEPET MANTIĞI ---
const CartContext = createContext();
const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [notification, setNotification] = useState({ open: false, message: '' });

  const addToCart = (product, size) => {
    setCart(prev => {
      // Sepet için ilk görseli kullanıyoruz
      const existing = prev.find(item => item.id === product.id && item.size === size);
      if (existing) return prev.map(item => item.id === product.id && item.size === size ? { ...item, qty: item.qty + 1 } : item);
      return [...prev, { ...product, image: product.images[0], size, qty: 1 }];
    });
    setNotification({ open: true, message: 'Ürün sepete eklendi' });
    setIsCartOpen(true);
  };
  const updateQuantity = (id, size, delta) => setCart(prev => prev.map(item => (item.id === id && item.size === size) ? { ...item, qty: Math.max(1, item.qty + delta) } : item));
  const removeFromCart = (id, size) => setCart(prev => prev.filter(item => !(item.id === id && item.size === size)));
  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, updateQuantity, removeFromCart, isCartOpen, setIsCartOpen, cartTotal, notification, setNotification }}>
      {children}
    </CartContext.Provider>
  );
};

// --- 4. PRODUCT CARD ---
const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  return (
    <Card 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      sx={{ height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}
    >
      <Box sx={{ position: 'relative', width: '100%', paddingTop: '133%', overflow: 'hidden', borderRadius: 1, bgcolor: '#1a1a1a' }}>
        
        {product.tag && (
          <Chip 
            label={product.tag} 
            sx={{ 
              position: 'absolute', top: 12, left: 12, zIndex: 2, 
              bgcolor: product.tag === 'Yeni Sezon' ? 'secondary.main' : 'primary.main', 
              color: 'white', fontWeight: 'bold', fontSize: '0.75rem', height: 24
            }} 
          />
        )}

        <IconButton 
          onClick={(e) => { e.stopPropagation(); setIsLiked(!isLiked); }}
          sx={{ 
            position: 'absolute', top: 8, right: 8, zIndex: 2, 
            bgcolor: 'rgba(0,0,0,0.3)', color: 'white',
            '&:hover': { bgcolor: 'white', color: 'secondary.main' } 
          }}
        >
          {isLiked ? <Favorite fontSize="small" color="error" /> : <FavoriteBorder fontSize="small" />}
        </IconButton>

        {/* Kartta ilk görseli gösteriyoruz */}
        <Box 
          component="img" 
          src={product.images[0]} 
          onClick={() => navigate(`/product/${product.id}`)}
          sx={{ 
            position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', 
            transition: 'transform 0.6s ease', 
            transform: isHovered ? 'scale(1.08)' : 'scale(1)',
            cursor: 'pointer'
          }} 
        />

        <Box 
          sx={{ 
            position: 'absolute', bottom: 0, left: 0, width: '100%', p: 2,
            background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
            display: 'flex', justifyContent: 'center',
            transition: '0.3s',
            opacity: isHovered ? 1 : 0,
            transform: isHovered ? 'translateY(0)' : 'translateY(10px)'
          }}
        >
           <Button 
             variant="contained" 
             color="primary" 
             fullWidth
             startIcon={<Visibility />}
             onClick={() => navigate(`/product/${product.id}`)}
             sx={{ borderRadius: 1, boxShadow: '0 4px 12px rgba(0,0,0,0.3)' }}
           >
             Ürünü İncele
           </Button>
        </Box>
      </Box>

      <CardContent sx={{ px: 0, pt: 2, flexGrow: 1 }}>
        <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: 1.5, fontSize: '0.7rem', display: 'block', mb: 0.5 }}>
          {product.category}
        </Typography>
        
        <Typography 
          variant="body1" 
          sx={{ 
            fontWeight: 500, fontSize: '1rem', lineHeight: 1.4, mb: 1, cursor: 'pointer',
            overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
            '&:hover': { color: 'primary.main' }
          }}
          onClick={() => navigate(`/product/${product.id}`)}
        >
          {product.name}
        </Typography>

        <Stack direction="row" alignItems="center" spacing={1}>
          <Typography variant="h6" color="primary.main" sx={{ fontWeight: 700 }}>
            {product.price} ₺
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
};

// --- 5. DİĞER BİLEŞENLER ---

const Navbar = () => {
  const { cart, setIsCartOpen } = useContext(CartContext);
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <AppBar position="sticky" sx={{ bgcolor: 'rgba(10,10,10,0.85)', backdropFilter: 'blur(16px)', borderBottom: '1px solid #222' }} elevation={0}>
      <Box sx={{ width: '100%', px: { xs: 2, md: 6 } }}>
        <Toolbar disableGutters sx={{ justifyContent: 'space-between', height: 80 }}>
          <Typography variant="h5" onClick={() => navigate('/')} sx={{ cursor: 'pointer', fontWeight: 900, letterSpacing: -0.5, display: 'flex', alignItems: 'center' }}>
            <span style={{ color: '#149954' }}>SINWAR</span>WEAR
            <WatermelonIcon color="secondary" sx={{ ml: 1, mb: 0.5, fontSize: '1.4rem' }} />
          </Typography>

          {!isMobile && (
            <Stack direction="row" spacing={4}>
              {['Ana Sayfa', 'Mağaza', 'Koleksiyon', 'İletişim'].map((item) => (
                 <Button key={item} color="inherit" onClick={() => navigate(item === 'Ana Sayfa' ? '/' : '/shop')} sx={{ fontSize: '0.95rem', color: 'text.secondary', '&:hover': { color: 'white' } }}>
                   {item}
                 </Button>
              ))}
            </Stack>
          )}

          <Stack direction="row" spacing={1} alignItems="center">
            <IconButton color="inherit" sx={{ color: 'text.secondary', '&:hover': { color: 'white' } }}><Search /></IconButton>
            <IconButton color="inherit" onClick={() => setIsCartOpen(true)} sx={{ color: 'text.secondary', '&:hover': { color: 'white' } }}>
              <Badge badgeContent={cart.length} color="primary"><ShoppingBag /></Badge>
            </IconButton>
            {isMobile && <IconButton color="inherit" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}><Menu /></IconButton>}
          </Stack>
        </Toolbar>
      </Box>
      {isMobile && mobileMenuOpen && (
        <Box sx={{ pb: 2, px: 2, bgcolor: 'background.default', borderBottom: '1px solid #222' }}>
          {['Ana Sayfa', 'Mağaza', 'Hikayemiz'].map((item) => (
            <Button key={item} fullWidth sx={{ justifyContent: 'flex-start', py: 1.5 }} color="inherit" onClick={() => { navigate(item === 'Ana Sayfa' ? '/' : '/shop'); setMobileMenuOpen(false); }}>{item}</Button>
          ))}
        </Box>
      )}
    </AppBar>
  );
};

const CartDrawer = () => {
  const { isCartOpen, setIsCartOpen, cart, removeFromCart, updateQuantity, cartTotal } = useContext(CartContext);
  return (
    <Drawer anchor="right" open={isCartOpen} onClose={() => setIsCartOpen(false)}>
      <Box sx={{ width: { xs: '100vw', sm: 450 }, height: '100%', display: 'flex', flexDirection: 'column', bgcolor: '#0f0f0f' }}>
        <Box p={3} display="flex" justifyContent="space-between" alignItems="center" borderBottom="1px solid #222">
          <Typography variant="h6" fontWeight="bold">SEPETİNİZ ({cart.length})</Typography>
          <IconButton onClick={() => setIsCartOpen(false)}><Close /></IconButton>
        </Box>
        <List sx={{ flexGrow: 1, overflowY: 'auto', px: 2 }}>
          {cart.length === 0 ? <Box display="flex" height="100%" alignItems="center" justifyContent="center"><Typography color="text.secondary">Sepetiniz şu an boş.</Typography></Box> : cart.map((item, idx) => (
            <ListItem key={idx} sx={{ mb: 2, borderBottom: '1px solid #222', pb: 2, alignItems: 'flex-start' }}>
              <Box component="img" src={item.image} sx={{ width: 90, height: 120, objectFit: 'cover', borderRadius: 1, mr: 2 }} />
              <Box flexGrow={1}>
                <Box display="flex" justifyContent="space-between" alignItems="flex-start">
                  <Typography variant="subtitle2" fontWeight="bold" sx={{ maxWidth: '80%' }}>{item.name}</Typography>
                  <IconButton size="small" color="error" onClick={() => removeFromCart(item.id, item.size)} sx={{ mt: -1, mr: -1 }}><DeleteOutline fontSize="small" /></IconButton>
                </Box>
                <Typography variant="caption" color="text.secondary" display="block" mb={1}>Beden: {item.size}</Typography>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Box display="flex" alignItems="center" border="1px solid #333" borderRadius={0}>
                    <IconButton size="small" onClick={() => updateQuantity(item.id, item.size, -1)}><Remove fontSize="small" /></IconButton>
                    <Typography sx={{ px: 1, fontSize: '0.9rem' }}>{item.qty}</Typography>
                    <IconButton size="small" onClick={() => updateQuantity(item.id, item.size, 1)}><Add fontSize="small" /></IconButton>
                  </Box>
                  <Typography fontWeight="bold" color="primary">{(item.price * item.qty).toLocaleString()} ₺</Typography>
                </Box>
              </Box>
            </ListItem>
          ))}
        </List>
        <Box p={3} borderTop="1px solid #222" bgcolor="#0f0f0f">
          <Box display="flex" justifyContent="space-between" mb={2}>
            <Typography color="text.secondary">Toplam Tutar</Typography>
            <Typography variant="h5" color="white" fontWeight="bold">{cartTotal.toLocaleString()} ₺</Typography>
          </Box>
          <Button fullWidth variant="contained" color="primary" size="large" sx={{ py: 2, fontSize: '1rem', borderRadius: 0 }}>ÖDEMEYE GEÇ</Button>
        </Box>
      </Box>
    </Drawer>
  );
};

// --- 6. SAYFALAR ---

const HomePage = () => {
  const navigate = useNavigate();
  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ 
        height: '95vh', width: '100%', position: 'relative',
        backgroundImage: 'linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(0,0,0,0.8)), url("https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?q=80&w=2560&auto=format&fit=crop")',
        backgroundSize: 'cover', backgroundPosition: 'center', 
        display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}>
        <Box sx={{ textAlign: 'center', zIndex: 2, px: 2, maxWidth: '800px' }}>
          <Typography variant="overline" sx={{ letterSpacing: 6, color: '#149954', fontWeight: 'bold', fontSize: '0.9rem' }}>YENİ KOLEKSİYON</Typography>
          <Typography variant="h1" color="white" sx={{ fontSize: { xs: '3rem', md: '6rem' }, fontWeight: 900, lineHeight: 1, mb: 3 }}>
            PALESTINE <br/> EVERYWHERE
          </Typography>
          <Typography variant="h6" color="grey.300" sx={{ mb: 5, fontWeight: 300, opacity: 0.9 }}>
            Modern tasarımlarla harmanlanmış kültürel miras.
          </Typography>
          <Button variant="contained" color="primary" size="large" sx={{ px: 6, py: 2, fontSize: '1.1rem', borderRadius: 0 }} onClick={() => navigate('/shop')}>
            ALIŞVERİŞE BAŞLA
          </Button>
        </Box>
      </Box>

      <Box sx={{ py: 12, px: { xs: 2, md: 8 }, width: '100%', bgcolor: 'background.default' }}>
        <Box display="flex" justifyContent="space-between" alignItems="end" mb={6}>
          <Typography variant="h3" fontWeight="bold" sx={{ letterSpacing: -1 }}>Öne Çıkanlar</Typography>
          <Button color="inherit" onClick={() => navigate('/shop')} sx={{ fontSize: '1rem', borderBottom: '1px solid white', borderRadius: 0, px: 0 }}>Tümünü Gör</Button>
        </Box>
        <Grid container spacing={4} rowSpacing={6}>
          {PRODUCTS.slice(0, 6).map(p => (
            <Grid item key={p.id} xs={12} sm={6} md={4} lg={3} xl={2}>
              <ProductCard product={p} />
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
};

const ShopPage = () => {
  const [category, setCategory] = useState('Tümü');
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [sort, setSort] = useState('newest');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  
  const filtered = useMemo(() => {
    let res = PRODUCTS.filter(p => (category === 'Tümü' || p.category === category) && (p.price >= priceRange[0] && p.price <= priceRange[1]));
    if (sort === 'priceLow') res.sort((a, b) => a.price - b.price);
    if (sort === 'priceHigh') res.sort((a, b) => b.price - a.price);
    if (sort === 'newest') res.sort((a, b) => new Date(b.date) - new Date(a.date));
    return res;
  }, [category, priceRange, sort]);

  const FilterContent = () => (
    <Box sx={{ p: 0 }}>
      <Typography variant="subtitle2" color="text.secondary" mb={2} letterSpacing={1}>KATEGORİLER</Typography>
      <FormGroup sx={{ mb: 4 }}>
        {['Tümü', 'Sweatshirt', 'T-Shirt', 'Polar', 'Aksesuar'].map(c => (
          <FormControlLabel key={c} control={<Checkbox checked={category === c} onChange={() => setCategory(c)} size="small" sx={{ color: '#444', '&.Mui-checked': { color: 'primary.main' } }} />} label={<Typography variant="body2">{c}</Typography>} />
        ))}
      </FormGroup>
      <Typography variant="subtitle2" color="text.secondary" mb={2} letterSpacing={1}>FİYAT</Typography>
      <Slider value={priceRange} onChange={(e, v) => setPriceRange(v)} min={0} max={2000} valueLabelDisplay="auto" sx={{ color: 'white', '& .MuiSlider-thumb': { borderRadius: 0 } }} />
      <Box display="flex" justifyContent="space-between"><Typography variant="caption" color="text.secondary">{priceRange[0]}₺</Typography><Typography variant="caption" color="text.secondary">{priceRange[1]}₺</Typography></Box>
    </Box>
  );

  return (
    <Box sx={{ py: 8, px: { xs: 2, md: 8 }, width: '100%' }}>
      <Grid container spacing={6}>
        <Grid item md={3} lg={2} sx={{ display: { xs: 'none', md: 'block' } }}>
           <Box sx={{ position: 'sticky', top: 120 }}>
             <Typography variant="h5" fontWeight="bold" mb={4}>Filtreler</Typography>
             <FilterContent />
           </Box>
        </Grid>
        <Grid item xs={12} sx={{ display: { md: 'none' }, mb: 2 }}>
           <Button variant="outlined" fullWidth startIcon={<FilterList />} onClick={() => setIsDrawerOpen(true)} sx={{ borderRadius: 0, borderColor: '#333', color: 'white' }}>Filtrele</Button>
        </Grid>
        <Grid item xs={12} md={9} lg={10}>
           <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
              <Typography variant="body1" color="text.secondary">{filtered.length} ürün listeleniyor</Typography>
              <FormControl variant="standard" size="small" sx={{ minWidth: 120 }}>
                 <Select value={sort} onChange={(e) => setSort(e.target.value)} disableUnderline sx={{ color: 'white', fontSize: '0.9rem' }}>
                   <MenuItem value="newest">En Yeniler</MenuItem>
                   <MenuItem value="priceLow">Fiyat Artan</MenuItem>
                   <MenuItem value="priceHigh">Fiyat Azalan</MenuItem>
                 </Select>
              </FormControl>
           </Box>
           <Grid container spacing={4} rowSpacing={6}>
             {filtered.map(p => (
               <Grid item key={p.id} xs={12} sm={6} md={4} lg={3} xl={2}>
                 <ProductCard product={p} />
               </Grid>
             ))}
           </Grid>
        </Grid>
      </Grid>
      <Drawer anchor="left" open={isDrawerOpen} onClose={() => setIsDrawerOpen(false)}>
         <Box sx={{ width: 300, p: 4, bgcolor: 'background.default', height: '100%' }}><FilterContent /></Box>
      </Drawer>
    </Box>
  );
};

// --- 7. GÜNCELLENMİŞ ÜRÜN DETAY SAYFASI ---
const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);
  const [size, setSize] = useState('');
  
  const product = PRODUCTS.find(p => p.id === parseInt(id));
  
  // Seçili ana fotoğrafı tutan state (varsayılan: ilk resim)
  const [selectedImage, setSelectedImage] = useState(product ? product.images[0] : '');

  if (!product) return <Box p={5}>Ürün bulunamadı</Box>;

  return (
    <Box sx={{ py: 8, px: { xs: 2, md: 10, lg: 20 }, width: '100%' }}>
      <Grid container spacing={8}>
        
        {/* SOL TARAF: GALERİ ALANI */}
        <Grid item xs={12} md={7}>
          {/* Ana Büyük Resim */}
          <Box sx={{ 
            position: 'relative', width: '100%', 
            paddingTop: '133%', // 3:4 Aspect Ratio
            overflow: 'hidden', borderRadius: 0, mb: 2,
            bgcolor: '#1a1a1a'
          }}>
             <Box 
              component="img" 
              src={selectedImage} 
              sx={{ 
                position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', 
                objectFit: 'cover', transition: 'opacity 0.3s' 
              }} 
            />
          </Box>

          {/* Küçük Resimler (Thumbnail Strip) */}
          <Stack 
            direction="row" 
            spacing={2} 
            sx={{ 
              overflowX: 'auto', // Mobilde yana kaydırma
              pb: 1, // Scrollbar için biraz boşluk
              '&::-webkit-scrollbar': { height: 4 },
              '&::-webkit-scrollbar-thumb': { backgroundColor: '#333', borderRadius: 2 }
            }}
          >
            {product.images.map((img, index) => (
              <Box 
                key={index}
                onClick={() => setSelectedImage(img)}
                sx={{ 
                  width: 80, height: 100, flexShrink: 0, cursor: 'pointer',
                  border: selectedImage === img ? '2px solid #149954' : '2px solid transparent', // Seçili olana yeşil çerçeve
                  opacity: selectedImage === img ? 1 : 0.6,
                  transition: 'all 0.2s',
                  '&:hover': { opacity: 1 }
                }}
              >
                <img src={img} alt={`thumb-${index}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </Box>
            ))}
          </Stack>
        </Grid>

        {/* SAĞ TARAF: BİLGİLER */}
        <Grid item xs={12} md={5} sx={{ display: 'flex', flexDirection: 'column', pt: { xs: 0, md: 4 } }}>
           <Typography color="primary" fontWeight="bold" mb={2} letterSpacing={2}>{product.category.toUpperCase()}</Typography>
           <Typography variant="h3" sx={{ mb: 2, fontSize: { xs: '2rem', md: '3rem' } }}>{product.name}</Typography>
           <Typography variant="h4" color="white" mb={4} fontWeight="300">{product.price} ₺</Typography>
           <Typography paragraph color="text.secondary" sx={{ fontSize: '1rem', lineHeight: 1.8, mb: 4 }}>{product.description}</Typography>
           
           <Box mb={4}>
             <Typography variant="subtitle2" mb={2}>BEDEN</Typography>
             <ToggleButtonGroup value={size} exclusive onChange={(e, v) => setSize(v)}>
               {product.sizes.map(s => (
                 <ToggleButton 
                   key={s} value={s} 
                   sx={{ 
                     width: 50, height: 50, mr: 1, 
                     border: '1px solid #333', color: 'white', 
                     '&.Mui-selected': { bgcolor: 'white', color: 'black', '&:hover': { bgcolor: '#ddd' } } 
                   }}
                 >
                   {s}
                 </ToggleButton>
               ))}
             </ToggleButtonGroup>
           </Box>

           <Button 
             variant="contained" 
             color="primary" 
             size="large" 
             fullWidth 
             sx={{ py: 2, borderRadius: 0, fontSize: '1rem', mb: 2 }} 
             disabled={!size} 
             onClick={() => addToCart(product, size)}
           >
             {size ? 'SEPETE EKLE' : 'BEDEN SEÇİNİZ'}
           </Button>

           <Box mt={4} pt={4} borderTop="1px solid #222">
             <Typography variant="caption" color="text.secondary" display="block" mb={1}>• 24 SAATTE KARGODA</Typography>
             <Typography variant="caption" color="text.secondary" display="block" mb={1}>• ÜCRETSİZ İADE DEĞİŞİM</Typography>
             <Typography variant="caption" color="text.secondary" display="block">• %100 YERLİ ÜRETİM</Typography>
           </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

// --- MAIN APP ---
export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <GlobalStyles styles={{
        html: { height: '100%', width: '100%' },
        body: { height: '100%', width: '100%', margin: 0, padding: 0, overflowX: 'hidden', backgroundColor: '#0a0a0a' },
        '#root': { height: '100%', width: '100%', display: 'flex', flexDirection: 'column' }
      }} />
      <CartProvider>
        <Router>
          <Navbar />
          <CartDrawer />
          <Box component="main" sx={{ flexGrow: 1, width: '100%' }}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/product/:id" element={<ProductDetail />} />
            </Routes>
          </Box>
          <CartContext.Consumer>
            {({ notification, setNotification }) => (
              <Snackbar open={notification.open} autoHideDuration={3000} onClose={() => setNotification({ ...notification, open: false })}>
                <Alert severity="success" variant="filled" sx={{ width: '100%', bgcolor: 'primary.main', color: 'white', borderRadius: 0 }}>{notification.message}</Alert>
              </Snackbar>
            )}
          </CartContext.Consumer>
          {/* FOOTER */}
          <Box sx={{ bgcolor: '#050505', borderTop: '1px solid #222', py: 10, px: { xs: 2, md: 8 } }}>
              <Grid container spacing={8}>
                 <Grid item xs={12} md={4}>
                    <Typography variant="h5" fontWeight="bold" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                        <span style={{color:'#149954'}}>SINWAR</span>WEAR
                        <WatermelonIcon color="secondary" sx={{ ml: 1, mb: 0.5, fontSize: '1.2rem' }} />
                    </Typography>
                    <Typography color="text.secondary" variant="body2" sx={{ lineHeight: 1.8 }}>From river to sea PALESTINE will be free! <br/> Köklerimizden gelen mirası modern sokak stiliyle birleştiriyoruz.</Typography>
                 </Grid>
                 <Grid item xs={6} md={2}>
                    <Typography variant="subtitle2" fontWeight="bold" gutterBottom color="white">MAĞAZA</Typography>
                    <Stack spacing={1}>
                      <Link to="/shop" style={{color:'#888', textDecoration:'none', fontSize:'0.9rem'}}>Yeni Gelenler</Link>
                      <Link to="/shop" style={{color:'#888', textDecoration:'none', fontSize:'0.9rem'}}>Çok Satanlar</Link>
                    </Stack>
                 </Grid>
                 <Grid item xs={6} md={2}>
                    <Typography variant="subtitle2" fontWeight="bold" gutterBottom color="white">DESTEK</Typography>
                    <Stack spacing={1}>
                      <Link to="#" style={{color:'#888', textDecoration:'none', fontSize:'0.9rem'}}>Sipariş Takibi</Link>
                      <Link to="#" style={{color:'#888', textDecoration:'none', fontSize:'0.9rem'}}>İade ve Değişim</Link>
                    </Stack>
                 </Grid>
                 <Grid item xs={12} md={4}>
                    <Typography variant="subtitle2" fontWeight="bold" gutterBottom color="white">BİZİ TAKİP ET</Typography>
                    <Stack direction="row" spacing={2}>
                       <IconButton sx={{ color: '#888', '&:hover': { color: 'white' } }}><Instagram /></IconButton>
                       <IconButton sx={{ color: '#888', '&:hover': { color: 'white' } }}><Twitter /></IconButton>
                       <IconButton sx={{ color: '#888', '&:hover': { color: 'white' } }}><Facebook /></IconButton>
                    </Stack>
                 </Grid>
              </Grid>
              <Typography align="center" color="text.secondary" sx={{ mt: 8, pt: 4, borderTop: '1px solid #111', fontSize: '0.75rem' }}>© 2025 SINWAR WEAR. ALL RIGHTS RESERVED.</Typography>
          </Box>
        </Router>
      </CartProvider>
    </ThemeProvider>
  );
}