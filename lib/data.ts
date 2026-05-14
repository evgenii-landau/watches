export interface Product {
  id: string
  name: string
  price: string
  image: string
  alt: string
  badge: string | null
  badgeVariant: 'default' | 'limited' | 'new' | null
}

export interface Collection {
  id: string
  name: string
  image: string
  alt: string
  badge: string | null
  badgeVariant: 'exclusive' | null
  size: 'large' | 'small'
}

export const products: Product[] = [
  {
    id: 'obsidian-chrono',
    name: 'The Obsidian Chrono',
    price: '$4,200',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAXXjnAKssttMD6HadT_tu0WmbDznR0n_hqGqxOwgmsBWsIenNLt4tuceBdVhIP0qPhlP1YyFr-6x_wd0fOZ39bR7CVSz6h1nK7toIBcb0HpgvHAmfN4KVfkxMMjwWrvo_lHZKf7zTDPkDJs7voMAr_ef3TpWLH9Gl0f4X6q0nPoy95zh74ezM79UKnsrDt8jHdWnNx6k6vnf4SIm7a81hS61eOOwa8raB6k1I9WSIfLtcWTdkwfJf4xuIXBEgafMUG96e76uhTkvU',
    alt: 'The Obsidian Chrono watch',
    badge: 'In Stock',
    badgeVariant: 'default',
  },
  {
    id: 'aureum-classic',
    name: 'The Aureum Classic',
    price: '$3,850',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBclVvndH9SoWDB0GiWcwI6UDSq1IF4fr3aOtlCVSKjkXHmHQvsAf-n7z_Nij-dMu18wdxYxp3Rv41iHnTTRMbLSclGFgpyS0BKJ1ICo5Ymgd7Sq0VKIDnE5aQJq6T1NTc4vX3igkMNPtbjaOdzjXwTOJHGH8_xPh7EzC8VAan3B04iX2_16Rw790XQdNxQD91B7x42Cjz-0uvlkWVq_I6JtLoiYXCb3uzan9tecR2Mi6hBITbMg1pAmSou3DgA7RRDUantVZ2j-xo',
    alt: 'The Aureum Classic watch',
    badge: null,
    badgeVariant: null,
  },
  {
    id: 'nocturne-diver',
    name: 'Nocturne Diver',
    price: '$5,100',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDOVlHK7etTgp2a2QRF87QPc3FN3wWMfGxQKCbi3yq5MojPPGdg6N2p9QHSsJf3JRlP_Z6_94Z2nrwjSn2nK6tRKXUljmHl2TkyWqJbGeB2Ri7OI-3eK7o7K1PKl-FRfreycxl-gXGacZInExba6o1aMhKO-A0ZKObLstjL4EI2s1pOOYM2THLd1mQcgxUX3W-DX8Y8nQR8i0DQr6TLocWNv7D7N4wDy5NxaNAd8oLtI1Mz0j86iiEFvFZukt8Htirwk2tHg_s3WPc',
    alt: 'Nocturne Diver watch',
    badge: 'New',
    badgeVariant: 'new',
  },
  {
    id: 'eclipse-skeleton',
    name: 'Eclipse Skeleton',
    price: '$8,500',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAK5Jc-GvuTLMjn4Fz8A0aGqDmx0AMP6xjYpdJUvYEjv_oweGDjdL6DgQ0vltu41Yq_iRG6dNdoeWfiFQ1SHIhBf71uFSQguBQ6cJ_tf9zs4O4dpv96UBBvIKxZaOMVvE-rz1ZIZSwXcJ8VHVZt5W7Gu59HHUlZ4KQONTJThUJejR_XFbbbNEatvHF5Fqr9xSGUjNCT82XNWKWVBE8Zi2kd5nn0FgwIulONt02I2WobhEDLiCe_Hy_dlWjEBd8qkgulPbCUfrAhi6I',
    alt: 'Eclipse Skeleton watch',
    badge: 'Limited',
    badgeVariant: 'limited',
  },
]

export const collections: Collection[] = [
  {
    id: 'men',
    name: 'MEN',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjCY9Aqr_KcTXLBdJZ9XQoKyaSk5ZLFWdC7TMc02RfyyDhXVOiDwCQUzphwRyybkDmXPgnOYnb6QzQePG7vUdUtyw78MiwN4pqxiBsKIeaeeXBhnr8HH6opx42HGCLN4jc2Y1OCFRLDo5o5g-8S0jGMBgrXZzBls-qlKEUrTBUXKqndo1-0xgixxABradyPHDoIUy6s-qTPmOVpfc22-lT5HDbKhYWe_efq9lCV3Eg9IxAloc_WjMQtKhEibuxTYifMbHfd8dvLXo',
    alt: "Men's Collection",
    badge: 'Collection',
    badgeVariant: null,
    size: 'large',
  },
  {
    id: 'women',
    name: 'WOMEN',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBy5ki1w-VLb530WfoIiR7nUyu4ITz-NN3s7ofRGl6-yzIjm_8ICNQqMWLxM126hPNjMfrGzdRZ_KuT6h1_NWF7Fg2i9r2b99gxIpaEnj5nQmsWROer9NN0WwhbItvLnjZ8X4Q8OFDPOa2d1_om2FE93YVr4miQ1tOeavvwaybN-DMEcFhkyOBJLXyGqW9suCuzo5BbAnOugt--hp_39npyJvNhoSkcYG9vF2RjxVjTsQI9vMBEebOt5N4EbIFnhdd2rqMSXD6ee50',
    alt: "Women's Collection",
    badge: null,
    badgeVariant: null,
    size: 'small',
  },
  {
    id: 'limited',
    name: 'LIMITED EDITION',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCSnZPuNRqNZMBnI_W8WhgL7OzBlrFfbMHXIU9iRjEbVhZX4FZdzJosm6rMRL6N8HJnRUHrvspn5YGS2yA5RLj5eWUqFVu1FOnOdYEcXIXBw7715VDr9Qr_xBCePGfVHdqoU67r4QlIhq2_zOQYNOYCoTy6LC7vFiNk-WILcGKNIGH0cWtbO09EJKSl35lAMaLe9bLQ4gpvbjD7_TOBmtYFilTX4K4oaQuUq3ukYdle-WpLNwzX3ywmHGAo5DbZmqK6pa22OP5ZREg',
    alt: 'Limited Edition Collection',
    badge: 'Exclusive',
    badgeVariant: 'exclusive',
    size: 'small',
  },
]
