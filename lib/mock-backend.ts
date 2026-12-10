/**
 * Local mock backend used in DEMO MODE (no Appwrite project configured).
 *
 * - Menu, categories and customizations are seeded from `lib/data.ts`.
 * - Accounts and the current session live in localStorage (web) so the
 *   demo survives page reloads. A demo account is always available.
 *
 * It exposes the same functions as `lib/appwrite.ts`, so screens do not
 * need to know which backend they are talking to.
 */
import dummyData from "./data";
import { DEMO_USER } from "./config";
import { readJSON, storage, writeJSON } from "./storage";
import { Category, CreateUserParams, Customization, GetMenuParams, MenuItem, SignInParams, User } from "@/type";

const USERS_KEY = "food-app:users";
const SESSION_KEY = "food-app:session";

type StoredUser = { $id: string; name: string; email: string; password: string; avatar: string; createdAt: string };

const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const now = new Date().toISOString();

// Fields every Appwrite document carries; filled in so the mock data has the same shape.
const doc = (id: string, collection: string) => ({
    $id: id,
    $collectionId: collection,
    $databaseId: "demo",
    $createdAt: now,
    $updatedAt: now,
    $permissions: [] as string[],
    $sequence: 0,
});

const delay = (ms = 120) => new Promise((resolve) => setTimeout(resolve, ms));

/** Upstream customization prices are in a different scale (e.g. Coke = 30); convert to dollars. */
const toDollars = (price: number) => Math.round(price * 10) / 100;

const categories: Category[] = dummyData.categories.map((c) => ({
    ...doc(slugify(c.name), "categories"),
    name: c.name,
    description: c.description,
})) as unknown as Category[];

const customizations: Customization[] = dummyData.customizations.map((c) => ({
    ...doc(slugify(c.name), "customizations"),
    name: c.name,
    price: toDollars(c.price),
    type: c.type,
})) as unknown as Customization[];

const menu: (MenuItem & { customizationIds: string[] })[] = dummyData.menu.map((m) => ({
    ...doc(slugify(m.name), "menu"),
    name: m.name,
    description: m.description,
    // Resized copies of the original images, bundled in /public/menu
    image_url: `/menu/${slugify(m.name)}.png`,
    price: m.price,
    rating: m.rating,
    calories: m.calories,
    protein: m.protein,
    type: m.category_name,
    categories: slugify(m.category_name),
    customizationIds: m.customizations.map(slugify),
})) as unknown as (MenuItem & { customizationIds: string[] })[];

// ---------- auth ----------

// Demo users have no uploaded avatar; the profile screen renders their initials instead.
const avatarFor = (_name: string) => "";

const getUsers = (): StoredUser[] => {
    const users = readJSON<StoredUser[]>(USERS_KEY, []);
    if (!users.some((u) => u.email === DEMO_USER.email)) {
        users.unshift({
            $id: "demo-user",
            ...DEMO_USER,
            avatar: avatarFor(DEMO_USER.name),
            createdAt: now,
        });
        writeJSON(USERS_KEY, users);
    }
    return users;
};

const toUser = (u: StoredUser): User =>
    ({ ...doc(u.$id, "users"), $createdAt: u.createdAt, name: u.name, email: u.email, avatar: u.avatar }) as unknown as User;

export const signIn = async ({ email, password }: SignInParams) => {
    await delay();
    const user = getUsers().find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (!user || user.password !== password) throw new Error("Invalid credentials. Please check the email and password.");
    storage.setItem(SESSION_KEY, user.$id);
};

export const createUser = async ({ email, password, name }: CreateUserParams) => {
    await delay();
    const users = getUsers();
    const normalized = email.trim().toLowerCase();
    if (users.some((u) => u.email.toLowerCase() === normalized)) throw new Error("A user with this email already exists.");
    if (password.length < 8) throw new Error("Password must be at least 8 characters.");

    const user: StoredUser = {
        $id: `user-${Date.now()}`,
        name: name.trim(),
        email: normalized,
        password,
        avatar: avatarFor(name),
        createdAt: new Date().toISOString(),
    };
    writeJSON(USERS_KEY, [...users, user]);
    storage.setItem(SESSION_KEY, user.$id);
    return toUser(user);
};

export const getCurrentUser = async () => {
    const id = storage.getItem(SESSION_KEY);
    if (!id) return null;
    const user = getUsers().find((u) => u.$id === id);
    return user ? toUser(user) : null;
};

export const signOut = async () => {
    storage.removeItem(SESSION_KEY);
};

// ---------- menu ----------

export const getMenu = async ({ category, query }: GetMenuParams) => {
    await delay();
    const q = query?.trim().toLowerCase();
    return menu.filter(
        (m) =>
            (!category || m.categories === category) &&
            (!q || m.name.toLowerCase().includes(q) || m.description.toLowerCase().includes(q)),
    );
};

export const getCategories = async () => categories;

export const getMenuItem = async ({ id }: { id: string }) => {
    await delay();
    const item = menu.find((m) => m.$id === id);
    if (!item) throw new Error("Menu item not found");
    return item as MenuItem;
};

export const getMenuCustomizations = async ({ id }: { id: string }) => {
    const item = menu.find((m) => m.$id === id);
    if (!item) return [];
    return customizations.filter((c) => item.customizationIds.includes(c.$id));
};

export const getImageUrl = (url: string) => url;
