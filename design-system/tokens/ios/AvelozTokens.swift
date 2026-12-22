// Gerado por scripts/build-tokens.mjs a partir de design-system/tokens/tokens.json. Não edite à mão.
import SwiftUI

public enum AvelozColor {
    public static let brandRed = Color(hex: 0xD00123)
    public static let brandWine = Color(hex: 0x8E131F)
    public static let brandYellow = Color(hex: 0xFDB420)
    public static let brandCream = Color(hex: 0xFFF0D5)
    public static let brandGraphite = Color(hex: 0x171313)
    public static let brandEarth = Color(hex: 0x65513F)
    public static let brandWhite = Color(hex: 0xFFFFFF)
    public static let surfaceBase = Color(hex: 0xFFFFFF)
    public static let surfaceSunken = Color(hex: 0xFBF6EE)
    public static let surfaceBrand = Color(hex: 0xFFF0D5)
    public static let textPrimary = Color(hex: 0x171313)
    public static let textSecondary = Color(hex: 0x65513F)
    public static let textOnBrand = Color(hex: 0xFFFFFF)
    public static let textDanger = Color(hex: 0xD00123)
    public static let textSuccess = Color(hex: 0x1E7A46)
    public static let borderField = Color(hex: 0x9A8774)
    public static let borderDivider = Color(hex: 0xEADFCB)
    public static let borderFocus = Color(hex: 0x8E131F)
    public static let statusSuccess = Color(hex: 0x1E7A46)
    public static let statusSuccessTint = Color(hex: 0xE6F2EA)
    public static let statusDanger = Color(hex: 0xD00123)
    public static let statusDangerTint = Color(hex: 0xFBE6E9)
    public static let statusWarning = Color(hex: 0xFDB420)
    public static let statusWarningTint = Color(hex: 0xFFF4D9)
    public static let statusInfo = Color(hex: 0x171313)
}

public enum AvelozSpace {
    public static let s1: CGFloat = 4
    public static let s2: CGFloat = 8
    public static let s3: CGFloat = 12
    public static let s4: CGFloat = 16
    public static let s5: CGFloat = 20
    public static let s6: CGFloat = 24
    public static let s8: CGFloat = 32
    public static let s10: CGFloat = 40
    public static let s12: CGFloat = 48
    public static let s16: CGFloat = 64
}

public enum AvelozRadius {
    public static let sm: CGFloat = 8
    public static let md: CGFloat = 12
    public static let lg: CGFloat = 16
    public static let xl: CGFloat = 24
    public static let pill: CGFloat = 999
    /// Ícone do app: 23.4% do lado (use .continuous).
}

public enum AvelozType {
    /// Splash, destaque, preço grande. 40/40, peso 900, tracking -0.01em.
    public static let display = Font.custom("Exo2-BlackItalic", size: 40, relativeTo: .largeTitle)
    /// Título de tela. 28/32, peso 800, tracking -0.005em.
    public static let title = Font.custom("Exo2-ExtraBoldItalic", size: 28, relativeTo: .largeTitle)
    /// Preço em card. 22/24, peso 900.
    public static let price = Font.custom("Exo2-BlackItalic", size: 22, relativeTo: .title3)
    /// Título de seção, nome de produto no detalhe. 20/26, peso 800.
    public static let subtitle = Font.custom("NunitoSans-ExtraBold", size: 20, relativeTo: .title3)
    /// Texto (Body iOS 17 pt). 17/25, peso 400.
    public static let body = Font.custom("NunitoSans-Regular", size: 17, relativeTo: .body)
    /// Botões, rótulos de ação. 17/25, peso 700.
    public static let bodyStrong = Font.custom("NunitoSans-Bold", size: 17, relativeTo: .body)
    /// Nome de produto em card, linha de lista. 15/21, peso 600.
    public static let callout = Font.custom("NunitoSans-SemiBold", size: 15, relativeTo: .callout)
    /// Apoio (manual: Apoio 700). Selos e rótulos curtos. 13/18, peso 700, tracking 0.04em.
    public static let support = Font.custom("NunitoSans-Bold", size: 13, relativeTo: .caption)
    /// Preço por unidade, De/por. 13/18, peso 400.
    public static let caption = Font.custom("NunitoSans-Regular", size: 13, relativeTo: .caption)
}

public enum AvelozMotion {
    public static let fast: Double = NaN
    public static let base: Double = NaN
    public static let screen: Double = NaN
    /// cubic-bezier(0.22, 1, 0.36, 1)
    public static let ease = Animation.timingCurve(0.22, 1, 0.36, 1, duration: base)
}

public enum AvelozLayout {
    /// Menor área de toque.
    public static let touchMin: CGFloat = 44
}

extension Color {
    init(hex: UInt32) {
        self.init(red: Double((hex >> 16) & 0xFF) / 255, green: Double((hex >> 8) & 0xFF) / 255, blue: Double(hex & 0xFF) / 255)
    }
}
