import './Placeholder.css';

const titles = {
  magazines: { icon: '📚', title: 'Magazine Store', desc: 'Browse our digital magazine collection.' },
  photos: { icon: '📸', title: 'Send Pics', desc: 'Upload your photos for printing.' },
  cart: { icon: '🛒', title: 'Shopping Cart', desc: 'Review your items before checkout.' },
  orders: { icon: '📦', title: 'My Orders', desc: 'Track your orders and fulfillment status.' },
  contact: { icon: '📞', title: 'Contact Us', desc: 'We\'re here to help!' },
};

export default function Placeholder({ page }) {
  const { icon, title, desc } = titles[page] || { icon: '📄', title: 'Page', desc: '' };
  return (
    <div className="placeholder-page">
      <div className="placeholder-icon">{icon}</div>
      <h1>{title}</h1>
      <p>{desc}</p>
      <p className="placeholder-note">Connect your API and add content here.</p>
    </div>
  );
}
