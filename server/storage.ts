import { db } from "./db";
import {
  users, products, services, appointments, orders, messages,
  type User, type InsertUser,
  type Product,
  type Service,
  type Appointment,
  type Order,
  type Message
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getAllUsers(): Promise<User[]>;

  // Products
  getProducts(category?: string): Promise<Product[]>;
  getProduct(id: number): Promise<Product | undefined>;
  createProduct(product: Omit<Product, "id">): Promise<Product>;
  updateProduct(id: number, product: Partial<Product>): Promise<Product>;
  deleteProduct(id: number): Promise<void>;

  // Services
  getServices(): Promise<Service[]>;
  createService(service: Omit<Service, "id">): Promise<Service>;

  // Appointments
  createAppointment(appointment: Omit<Appointment, "id" | "status">): Promise<Appointment>;
  getAppointments(): Promise<Appointment[]>;

  // Orders
  createOrder(order: Omit<Order, "id" | "createdAt" | "status">): Promise<Order>;
  getOrders(): Promise<Order[]>;

  // Messages
  createMessage(message: Omit<Message, "id" | "createdAt">): Promise<Message>;

  // Seeding
  seedAdmin(): Promise<void>;
  seedProducts(): Promise<void>;
  seedServices(): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getAllUsers(): Promise<User[]> {
    return await db.select().from(users);
  }

  async getProducts(category?: string): Promise<Product[]> {
    if (category && category !== 'Todos') {
      return await db.select().from(products).where(eq(products.category, category));
    }
    return await db.select().from(products);
  }

  async getProduct(id: number): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product;
  }

  async createProduct(product: Omit<Product, "id">): Promise<Product> {
    const [newProduct] = await db.insert(products).values(product).returning();
    return newProduct;
  }

  async updateProduct(id: number, product: Partial<Product>): Promise<Product> {
    const [updated] = await db.update(products).set(product).where(eq(products.id, id)).returning();
    return updated;
  }

  async deleteProduct(id: number): Promise<void> {
    await db.delete(products).where(eq(products.id, id));
  }

  async getServices(): Promise<Service[]> {
    return await db.select().from(services);
  }

  async createService(service: Omit<Service, "id">): Promise<Service> {
    const [newService] = await db.insert(services).values(service).returning();
    return newService;
  }

  async createAppointment(appointment: Omit<Appointment, "id" | "status">): Promise<Appointment> {
    const [newAppointment] = await db.insert(appointments).values(appointment).returning();
    return newAppointment;
  }

  async getAppointments(): Promise<Appointment[]> {
    return await db.select().from(appointments);
  }

  async createOrder(order: Omit<Order, "id" | "createdAt" | "status">): Promise<Order> {
    const [newOrder] = await db.insert(orders).values(order).returning();
    return newOrder;
  }

  async getOrders(): Promise<Order[]> {
    return await db.select().from(orders);
  }

  async createMessage(message: Omit<Message, "id" | "createdAt">): Promise<Message> {
    const [newMessage] = await db.insert(messages).values(message).returning();
    return newMessage;
  }

  // Seeding
  async seedAdmin() {
    // Only implemented in route handler logic for now, or here if needed.
    // Logic will be in routes.ts to handle password hashing check
  }

  async seedProducts() {
    const count = await db.select().from(products);
    if (count.length === 0) {
      await db.insert(products).values([
        {
          name: "Ração Premium Cães Adultos",
          description: "Sabor Frango e Arroz, 15kg. Nutrição completa para seu melhor amigo.",
          category: "Ração",
          price: "189.90",
          imageUrl: "https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?w=400"
        },
        {
          name: "Brinquedo Mordedor Resistente",
          description: "Borracha natural, ideal para cães de médio porte.",
          category: "Brinquedos",
          price: "45.50",
          imageUrl: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=400"
        },
        {
          name: "Shampoo Hipoalergênico",
          description: "Fórmula suave para peles sensíveis, 500ml.",
          category: "Higiene",
          price: "32.00",
          imageUrl: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400"
        },
        {
          name: "Coleira Ajustável Refletiva",
          description: "Segurança para passeios noturnos, tamanho M.",
          category: "Acessórios",
          price: "55.00",
          imageUrl: "https://images.unsplash.com/photo-1517423568366-0283b59fad99?w=400"
        },
        {
          name: "Ração Gatos Castrados",
          description: "Salmão, 10kg. Controle de peso e saúde urinária.",
          category: "Ração",
          price: "145.90",
          imageUrl: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400" 
        },
        {
            name: "Arranhador Torre",
            description: "Torre de sisal com 3 andares e brinquedo suspenso.",
            category: "Brinquedos",
            price: "220.00",
            imageUrl: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=400"
        }
      ]);
    }
  }

  async seedServices() {
    const count = await db.select().from(services);
    if (count.length === 0) {
      await db.insert(services).values([
        {
          name: "Banho e Tosa",
          description: "Banho completo com produtos premium, tosa higiênica e corte de unhas.",
          price: "80.00",
          imageUrl: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=400"
        },
        {
          name: "Consulta Veterinária",
          description: "Avaliação completa da saúde do seu pet com veterinários experientes.",
          price: "150.00",
          imageUrl: "https://images.unsplash.com/photo-1628009368231-760335546e96?w=400"
        },
        {
          name: "Vacinação",
          description: "Aplicação de vacinas anuais (V10, V8, Raiva). Consulte disponibilidade.",
          price: "90.00",
          imageUrl: "https://images.unsplash.com/photo-1628009368231-760335546e96?w=400"
        },
        {
          name: "Hidratação Profunda",
          description: "Tratamento para pelos ressecados, devolvendo brilho e maciez.",
          price: "60.00",
          imageUrl: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=400"
        }
      ]);
    }
  }
}

export const storage = new DatabaseStorage();
