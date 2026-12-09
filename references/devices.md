# Device Presets Reference (23 Devices)

All presets are defined in `scripts/devices.mjs` and exposed via `GET /api/devices`
or `node scripts/server.mjs --list-devices --json`.

## iPhone (7)
| ID | Name | OS | Viewport (px) | DPR | Cutout | Safe Area (top / bottom) |
|----|------|----|---------------|-----|--------|--------------------------|
| `iphone-16-pro-max` | iPhone 16 Pro Max | iOS 18 | 440 × 956 | 3x | Dynamic Island | 62px / 34px |
| `iphone-16-pro` | iPhone 16 Pro | iOS 18 | 393 × 852 | 3x | Dynamic Island | 59px / 34px |
| `iphone-16` | iPhone 16 | iOS 18 | 393 × 852 | 3x | Dynamic Island | 59px / 34px |
| `iphone-15-pro` | iPhone 15 Pro | iOS 17 | 393 × 852 | 3x | Dynamic Island | 59px / 34px |
| `iphone-14` | iPhone 14 | iOS 17 | 390 × 844 | 3x | Notch | 47px / 34px |
| `iphone-13-mini` | iPhone 13 mini | iOS 17 | 375 × 812 | 3x | Notch | 50px / 34px |
| `iphone-se` | iPhone SE (3rd gen) | iOS 18 | 375 × 667 | 2x | None | 20px / 0px |

## Android Phones (10)
| ID | Name | OS | Viewport (px) | DPR | Cutout | Safe Area (top / bottom) |
|----|------|----|---------------|-----|--------|--------------------------|
| `pixel-9-pro-xl` | Google Pixel 9 Pro XL | Android 15 | 448 × 998 | 3x | Punch-hole | 38px / 24px |
| `pixel-9-pro` | Google Pixel 9 Pro | Android 15 | 412 × 915 | 3x | Punch-hole | 36px / 24px |
| `pixel-8a` | Google Pixel 8a | Android 15 | 412 × 915 | 2.625x | Punch-hole | 34px / 24px |
| `galaxy-s24-ultra` | Samsung Galaxy S24 Ultra | Android 14 | 412 × 915 | 3.5x | Punch-hole | 34px / 24px |
| `galaxy-s24` | Samsung Galaxy S24 | Android 14 | 360 × 780 | 3x | Punch-hole | 32px / 24px |
| `galaxy-a55` | Samsung Galaxy A55 | Android 14 | 384 × 854 | 2.8125x | Punch-hole | 32px / 24px |
| `galaxy-z-fold-6` | Samsung Galaxy Z Fold 6 (Unfolded) | Android 14 | 690 × 829 | 3x | None | 28px / 24px |
| `oneplus-12` | OnePlus 12 | Android 15 | 412 × 919 | 3.5x | Punch-hole | 34px / 24px |
| `xiaomi-14-pro` | Xiaomi 14 Pro | Android 14 | 412 × 915 | 3.5x | Punch-hole | 34px / 24px |
| `redmi-note-13` | Xiaomi Redmi Note 13 | Android 14 | 393 × 873 | 2.75x | Punch-hole | 32px / 24px |

## iPad (4)
| ID | Name | OS | Viewport (px) | DPR | Cutout | Safe Area (top / bottom) |
|----|------|----|---------------|-----|--------|--------------------------|
| `ipad-mini` | iPad mini (6th/7th gen) | iPadOS 18 | 744 × 1133 | 2x | None | 24px / 20px |
| `ipad-air-11` | iPad Air 11" | iPadOS 18 | 820 × 1180 | 2x | None | 24px / 20px |
| `ipad-pro-11` | iPad Pro 11" (M4) | iPadOS 18 | 834 × 1210 | 2x | None | 24px / 20px |
| `ipad-pro-13` | iPad Pro 13" (M4) | iPadOS 18 | 1032 × 1376 | 2x | None | 24px / 20px |

## Android Tablets (2)
| ID | Name | OS | Viewport (px) | DPR | Cutout | Safe Area (top / bottom) |
|----|------|----|---------------|-----|--------|--------------------------|
| `galaxy-tab-s9` | Samsung Galaxy Tab S9 | Android 14 | 800 × 1280 | 2x | None | 24px / 20px |
| `pixel-tablet` | Google Pixel Tablet | Android 15 | 800 × 1280 | 2x | None | 24px / 20px |
