// Gerado por scripts/build-tokens.mjs a partir de design-system/tokens/tokens.json. Não edite à mão.
package br.com.aveloz.designsystem

import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.em
import androidx.compose.ui.unit.sp

object AvelozColors {
    val BrandRed = Color(0xFFD00123)
    val BrandWine = Color(0xFF8E131F)
    val BrandYellow = Color(0xFFFDB420)
    val BrandCream = Color(0xFFFFF0D5)
    val BrandGraphite = Color(0xFF171313)
    val BrandEarth = Color(0xFF65513F)
    val BrandWhite = Color(0xFFFFFFFF)
    val SurfaceBase = Color(0xFFFFFFFF)
    val SurfaceSunken = Color(0xFFFBF6EE)
    val SurfaceBrand = Color(0xFFFFF0D5)
    val TextPrimary = Color(0xFF171313)
    val TextSecondary = Color(0xFF65513F)
    val TextOnBrand = Color(0xFFFFFFFF)
    val TextDanger = Color(0xFFD00123)
    val TextSuccess = Color(0xFF1E7A46)
    val BorderField = Color(0xFF9A8774)
    val BorderDivider = Color(0xFFEADFCB)
    val BorderFocus = Color(0xFF8E131F)
    val StatusSuccess = Color(0xFF1E7A46)
    val StatusSuccessTint = Color(0xFFE6F2EA)
    val StatusDanger = Color(0xFFD00123)
    val StatusDangerTint = Color(0xFFFBE6E9)
    val StatusWarning = Color(0xFFFDB420)
    val StatusWarningTint = Color(0xFFFFF4D9)
    val StatusInfo = Color(0xFF171313)
}

object AvelozSpace {
    val S1 = 4.dp
    val S2 = 8.dp
    val S3 = 12.dp
    val S4 = 16.dp
    val S5 = 20.dp
    val S6 = 24.dp
    val S8 = 32.dp
    val S10 = 40.dp
    val S12 = 48.dp
    val S16 = 64.dp
}

object AvelozRadius {
    val Sm = 8.dp
    val Md = 12.dp
    val Lg = 16.dp
    val Xl = 24.dp
    val Pill = 999.dp
}

/** Troque pelas famílias carregadas em res/font (Exo 2 e Nunito Sans). */
class AvelozFonts(val display: FontFamily = FontFamily.Default, val text: FontFamily = FontFamily.Default)

class AvelozTypography(f: AvelozFonts = AvelozFonts()) {
    /** Splash, destaque, preço grande. */
    val display = TextStyle(fontFamily = f.display, fontSize = 40.sp, lineHeight = 40.sp, fontWeight = FontWeight.W900, fontStyle = FontStyle.Italic, letterSpacing = -0.01.em)
    /** Título de tela. */
    val title = TextStyle(fontFamily = f.display, fontSize = 28.sp, lineHeight = 32.sp, fontWeight = FontWeight.W800, fontStyle = FontStyle.Italic, letterSpacing = -0.005.em)
    /** Preço em card. */
    val price = TextStyle(fontFamily = f.display, fontSize = 22.sp, lineHeight = 24.sp, fontWeight = FontWeight.W900, fontStyle = FontStyle.Italic)
    /** Título de seção, nome de produto no detalhe. */
    val subtitle = TextStyle(fontFamily = f.text, fontSize = 20.sp, lineHeight = 26.sp, fontWeight = FontWeight.W800)
    /** Texto (Body iOS 17 pt). */
    val body = TextStyle(fontFamily = f.text, fontSize = 17.sp, lineHeight = 25.sp, fontWeight = FontWeight.W400)
    /** Botões, rótulos de ação. */
    val bodyStrong = TextStyle(fontFamily = f.text, fontSize = 17.sp, lineHeight = 25.sp, fontWeight = FontWeight.W700)
    /** Nome de produto em card, linha de lista. */
    val callout = TextStyle(fontFamily = f.text, fontSize = 15.sp, lineHeight = 21.sp, fontWeight = FontWeight.W600)
    /** Apoio (manual: Apoio 700). Selos e rótulos curtos. */
    val support = TextStyle(fontFamily = f.text, fontSize = 13.sp, lineHeight = 18.sp, fontWeight = FontWeight.W700, letterSpacing = 0.04.em)
    /** Preço por unidade, De/por. */
    val caption = TextStyle(fontFamily = f.text, fontSize = 13.sp, lineHeight = 18.sp, fontWeight = FontWeight.W400)
}

object AvelozMotion {
    const val FAST = [object Object]
    const val BASE = [object Object]
    const val SCREEN = [object Object]
    val Ease = CubicBezierEasing(0.22f, 1f, 0.36f, 1f)
}

object AvelozLayout {
    val TouchMin = 44.dp
}
