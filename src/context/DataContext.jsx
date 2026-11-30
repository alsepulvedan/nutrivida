import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { dataService, formatPrice } from '../services/dataService';
import { catalogoService } from '../services/catalogoService';
import { authService } from '../services/authService';
import { pedidoService } from '../services/pedidoService';
const DataContext = createContext();

export function DataProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorCatalogo, setErrorCatalogo] = useState(null);

  // --- CATÁLOGO DESDE EL BACKEND ---
  const cargarCatalogo = useCallback(async () => {
    try {
      const [productosApi, categoriasApi] = await Promise.all([
        catalogoService.listarProductos(),
        catalogoService.listarCategorias()
      ]);
      setProducts(productosApi);
      setCategories(categoriasApi);
      setErrorCatalogo(null);
    } catch (err) {
      console.error('Error cargando catálogo:', err.message);
      setErrorCatalogo(err.message);
    }
  }, []);

  // --- RESTAURAR SESIÓN AL RECARGAR LA PÁGINA ---
  const restaurarSesion = useCallback(async () => {
    if (!authService.haySesion()) {
      setCurrentUser(null);
      return;
    }
    try {
      const perfil = await authService.obtenerPerfil();
      setCurrentUser(perfil);
    } catch {
      authService.logout();
      setCurrentUser(null);
    }
  }, []);

  // --- CARGA INICIAL ---
  const refreshData = useCallback(async () => {
    // Borrar la sesión antigua que guardaba la contraseña en el navegador
    localStorage.removeItem('nutrivida_current_user');

    dataService.init();
    setUsers([...dataService.getUsers()]);
    setOrders([...dataService.getOrders()]);

    await Promise.all([cargarCatalogo(), restaurarSesion()]);
    setIsLoading(false);
  }, [cargarCatalogo, restaurarSesion]);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  // Si el token y el refresh vencen, api.js avisa con este evento
  useEffect(() => {
    const manejarSesionExpirada = () => setCurrentUser(null);
    window.addEventListener('sesion-expirada', manejarSesionExpirada);
    return () => window.removeEventListener('sesion-expirada', manejarSesionExpirada);
  }, []);

  // --- MÉTODOS CRUD DE PRODUCTOS (se migran en la Fase 6) ---
  const addProduct = (productData) => {
    const created = dataService.createProduct(productData);
    setProducts([...dataService.getProducts()]);
    return created;
  };

  const editProduct = (id, updatedData) => {
    const updated = dataService.updateProduct(id, updatedData);
    setProducts([...dataService.getProducts()]);
    return updated;
  };

  const removeProduct = (id) => {
    const remaining = dataService.deleteProduct(id);
    setProducts([...remaining]);
  };

  // --- MÉTODOS CRUD DE CATEGORÍAS (se migran en la Fase 6) ---
  const addCategory = (categoryData) => {
    const created = dataService.createCategory(categoryData);
    setCategories([...dataService.getCategories()]);
    return created;
  };

  const editCategory = (id, updatedData) => {
    const updated = dataService.updateCategory(id, updatedData);
    setCategories([...dataService.getCategories()]);
    return updated;
  };

  const removeCategory = (id) => {
    const remaining = dataService.deleteCategory(id);
    setCategories([...remaining]);
  };

  // --- MÉTODOS CRUD DE USUARIOS (se migran en la Fase 6) ---
  const addUser = (userData) => {
    const created = dataService.createUser(userData);
    setUsers([...dataService.getUsers()]);
    return created;
  };

  const editUser = (id, updatedData) => {
    const updated = dataService.updateUser(id, updatedData);
    setUsers([...dataService.getUsers()]);
    return updated;
  };

  const removeUser = (id) => {
    const remaining = dataService.deleteUser(id);
    setUsers([...remaining]);
  };

  // --- ÓRDENES (se migra en el paso 4.4) ---
   const addOrder = async (carrito) => {
    const pedido = await pedidoService.crear(carrito);
    await cargarCatalogo(); // el stock cambió en el backend: refrescar
    return pedido;
  };
  // --- AUTENTICACIÓN CON EL BACKEND (JWT) ---
  const login = async (email, password) => {
    try {
      const usuario = await authService.login(email, password);
      setCurrentUser(usuario);
      return { success: true, user: usuario };
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  const register = async (userData) => {
    try {
      const usuario = await authService.registrar(userData);
      setCurrentUser(usuario);
      return { success: true, user: usuario };
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  const logout = () => {
    authService.logout();
    setCurrentUser(null);
  };

  // --- HELPERS Y CONSULTAS ---
  const getCriticalProducts = () => {
    return products.filter((p) => Number(p.stock) <= Number(p.stockCritico));
  };

  const getOfferProducts = () => {
    return products.filter((p) => p.enOferta === true);
  };

  const getProductsByCategory = (catIdentifier) => {
    return products.filter(
      (p) =>
        String(p.categoriaId) === String(catIdentifier) ||
        p.categoria.toLowerCase() === String(catIdentifier).toLowerCase()
    );
  };

  return (
    <DataContext.Provider
      value={{
        products,
        categories,
        users,
        orders,
        currentUser,
        isLoading,
        errorCatalogo,
        refreshData,
        cargarCatalogo,
        addProduct,
        editProduct,
        removeProduct,
        getCriticalProducts,
        getOfferProducts,
        getProductsByCategory,
        addCategory,
        editCategory,
        removeCategory,
        addUser,
        editUser,
        removeUser,
        addOrder,
        login,
        logout,
        register,
        formatPrice
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}