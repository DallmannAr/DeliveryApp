import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  containerFull: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  scrollContainer: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  // Estilos da Tela de Onboarding
  onboardingContent: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  bagContainer: {
    width: 200,
    height: 200,
    marginBottom: 40,
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  bagEmoji: {
    fontSize: 120,
    fontFamily: "MontSerrat",
  },
  productEmoji: {
    position: "absolute",
  },
  onboardingTitle: {
    fontSize: 28,

    fontFamily: "MontSerrat",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 16,
    color: "#000",
  },
  onboardingDescription: {
    fontSize: 14,

    fontFamily: "MontSerrat",
    textAlign: "center",
    color: "#666",
    marginBottom: 40,
    lineHeight: 22,
  },
  startButton: {
    backgroundColor: "#7758DB",
    paddingHorizontal: 40,
    paddingVertical: 16,
    borderRadius: 30,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  startButtonText: {
    color: "#FFFFFF",
    fontSize: 16,

    fontFamily: "MontSerrat",
    fontWeight: "600",
    letterSpacing: 1,
  },
  startButtonArrow: {
    color: "#FFFFFF",
    fontSize: 18,

    fontFamily: "MontSerrat",
    fontWeight: "bold",
    marginLeft: 8,
  },
  // Estilos do Header
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    paddingTop: 16,
  },
  locationContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  locationIcon: {
    fontSize: 20,

    fontFamily: "MontSerrat",
    marginRight: 4,
  },
  locationText: {
    fontSize: 14,

    fontFamily: "MontSerrat",
    color: "#333",
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#7758DB",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 20,

    fontFamily: "MontSerrat",
  },
  // Estilos da Home
  welcomeSection: {
    padding: 16,
    paddingTop: 8,
  },
  welcomeText: {
    fontSize: 14,

    fontFamily: "MontSerrat",
    color: "#666",
    marginBottom: 4,
  },
  questionText: {
    fontSize: 18,

    fontFamily: "MontSerrat",
    fontWeight: "600",
    color: "#000",
  },
  sectionTitle: {
    fontSize: 16,

    fontFamily: "MontSerrat",
    fontWeight: "600",
    color: "#000",
    paddingHorizontal: 16,
    marginTop: 24,
    marginBottom: 12,
  },
  categoriesScroll: {
    paddingLeft: 16,
  },
  categoriesContent: {
    paddingRight: 16,
  },
  categoryCard: {
    width: 120,
    height: 120,
    borderRadius: 16,
    padding: 16,
    marginRight: 12,
    justifyContent: "space-between",
  },
  categoryEmoji: {
    fontSize: 40,

    fontFamily: "MontSerrat",
  },
  categoryName: {
    fontSize: 14,

    fontFamily: "MontSerrat",
    fontWeight: "600",
    color: "#000",
  },
  purchaseCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    backgroundColor: "#F8F8F8",
    borderRadius: 12,
  },
  purchaseIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  purchaseEmoji: {
    fontSize: 30,

    fontFamily: "MontSerrat",
  },
  purchaseInfo: {
    flex: 1,
  },
  purchaseName: {
    fontSize: 16,

    fontFamily: "MontSerrat",
    fontWeight: "600",
    color: "#000",
    marginBottom: 4,
  },
  purchaseDate: {
    fontSize: 12,

    fontFamily: "MontSerrat",
    color: "#666",
  },
  purchasePrice: {
    alignItems: "flex-end",
  },
  priceText: {
    fontSize: 16,

    fontFamily: "MontSerrat",
    fontWeight: "700",
    color: "#000",
    marginBottom: 2,
  },
  itemsText: {
    fontSize: 12,

    fontFamily: "MontSerrat",
    color: "#666",
  },
  // Estilos da Pesquisa
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 16,
    marginBottom: 24,
    backgroundColor: "#F5F5F5",
    borderRadius: 12,
    paddingHorizontal: 16,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 14,

    fontFamily: "MontSerrat",
    color: "#000",
  },
  searchIcon: {
    fontSize: 20,

    fontFamily: "MontSerrat",
  },
  categoriesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 16,
    justifyContent: "space-between",
  },
  categoryGridCard: {
    width: "48%",
    height: 100,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    justifyContent: "space-between",
  },
  categoryGridEmoji: {
    fontSize: 36,

    fontFamily: "MontSerrat",
  },
  categoryGridName: {
    fontSize: 14,

    fontFamily: "MontSerrat",
    fontWeight: "600",
    color: "#000",
  },
  // Estilos do Carrinho
  cartHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    paddingTop: 16,
  },
  backButton: {
    marginRight: 12,
  },
  backButtonText: {
    fontSize: 28,

    fontFamily: "MontSerrat",
    color: "#000",
  },
  cartTitle: {
    fontSize: 20,

    fontFamily: "MontSerrat",
    fontWeight: "bold",
    color: "#000",
  },
  cartContent: {
    flex: 1,
    padding: 16,
  },
  cartItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    padding: 12,
    backgroundColor: "#F8F8F8",
    borderRadius: 12,
  },
  cartItemIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  cartItemEmoji: {
    fontSize: 30,

    fontFamily: "MontSerrat",
  },
  cartItemInfo: {
    flex: 1,
  },
  cartItemName: {
    fontSize: 16,

    fontFamily: "MontSerrat",
    fontWeight: "600",
    color: "#000",
    marginBottom: 4,
  },
  cartItemDetails: {
    fontSize: 12,

    fontFamily: "MontSerrat",
    color: "#666",
  },
  editButtonContainer: {
    padding: 8,
  },
  editButton: {
    fontSize: 12,

    fontFamily: "MontSerrat",
    color: "#999",
  },
  cartFooter: {
    backgroundColor: "#7758DB",
    padding: 20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  totalContainer: {
    marginBottom: 16,
  },
  totalLabel: {
    fontSize: 14,

    fontFamily: "MontSerrat",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  totalAmount: {
    fontSize: 28,

    fontFamily: "MontSerrat",
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  payButton: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#FFFFFF",
  },
  payButtonText: {
    color: "#FFFFFF",
    fontSize: 16,

    fontFamily: "MontSerrat",
    fontWeight: "600",
  },
  // Estilos da Barra de Navegação
  navBar: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderTopWidth: 1,
    borderTopColor: "#F0F0F0",
    justifyContent: "space-around",
  },
  navButton: {
    padding: 8,
  },
  navIcon: {
    fontSize: 24,

    fontFamily: "MontSerrat",
    opacity: 0.4,
  },
  navIconActive: {
    opacity: 1,
  },
});

export default styles;
