(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/three/product-model.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FloorGlow",
    ()=>FloorGlow,
    "PRODUCT_FLOOR",
    ()=>PRODUCT_FLOOR,
    "ProductModel",
    ()=>ProductModel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export F as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Texture$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/core/Texture.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature(), _s4 = __turbopack_context__.k.signature(), _s5 = __turbopack_context__.k.signature(), _s6 = __turbopack_context__.k.signature(), _s7 = __turbopack_context__.k.signature(), _s8 = __turbopack_context__.k.signature(), _s9 = __turbopack_context__.k.signature(), _s10 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
/**
 * Parametric 3D product representation rebuilt from the real packaging:
 *  - proportions measured from the supplied photographs (tall slim bottles,
 *    squat jars, slim tubes, pillow sachets)
 *  - flip-top disc caps, dome jar lids and knurled tube caps like the real packs
 *  - labels wrap the full circumference with seam-free textures
 * The label front design always faces the camera.
 */ const BODY_WHITE = "#eef1f4";
/* ------------------------------------------------------------------ */ /* shared helpers                                                      */ /* ------------------------------------------------------------------ */ function useLabelTexture(src) {
    _s();
    const raw = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Texture$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTexture"])(src);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useLabelTexture.useMemo": ()=>{
            const t = raw.clone();
            t.colorSpace = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SRGBColorSpace"];
            t.anisotropy = 8;
            t.wrapS = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RepeatWrapping"];
            t.needsUpdate = true;
            return t;
        }
    }["useLabelTexture.useMemo"], [
        raw
    ]);
}
_s(useLabelTexture, "KlcZN/3e8C8rQcxlnsPUY0AZQtI=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Texture$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTexture"]
    ];
});
/** Full-circumference label shell that hugs the body radius. */ function WrapLabel({ texture, radius, height, y }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
        position: [
            0,
            y,
            0
        ],
        rotation: [
            0,
            Math.PI,
            0
        ],
        renderOrder: 1,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("cylinderGeometry", {
                args: [
                    radius,
                    radius,
                    height,
                    96,
                    1,
                    true
                ]
            }, void 0, false, {
                fileName: "[project]/src/components/three/product-model.tsx",
                lineNumber: 50,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshPhysicalMaterial", {
                map: texture,
                roughness: 0.42,
                metalness: 0,
                clearcoat: 0.55,
                clearcoatRoughness: 0.35,
                envMapIntensity: 1.0
            }, void 0, false, {
                fileName: "[project]/src/components/three/product-model.tsx",
                lineNumber: 51,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/three/product-model.tsx",
        lineNumber: 49,
        columnNumber: 5
    }, this);
}
_c = WrapLabel;
/** Smooth revolution body from a profile of (radius, y) points. */ function LatheBody({ points, color = BODY_WHITE, roughness = 0.2 }) {
    _s1();
    const geo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "LatheBody.useMemo[geo]": ()=>{
            const pts = points.map({
                "LatheBody.useMemo[geo].pts": ([r, y])=>new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector2"](r, y)
            }["LatheBody.useMemo[geo].pts"]);
            const g = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LatheGeometry"](pts, 96);
            g.computeVertexNormals();
            return g;
        }
    }["LatheBody.useMemo[geo]"], [
        points
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
        geometry: geo,
        castShadow: true,
        receiveShadow: true,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshPhysicalMaterial", {
            color: color,
            roughness: roughness,
            metalness: 0.02,
            clearcoat: 1,
            clearcoatRoughness: 0.12,
            envMapIntensity: 1.25,
            side: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DoubleSide"]
        }, void 0, false, {
            fileName: "[project]/src/components/three/product-model.tsx",
            lineNumber: 81,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/three/product-model.tsx",
        lineNumber: 80,
        columnNumber: 5
    }, this);
}
_s1(LatheBody, "piii1S6cZ4PIVk7/qHfg4oHu94E=");
_c1 = LatheBody;
/* ------------------------------------------------------------------ */ /* tall 200ml-style bottle (shea, fruit burst, acne, oil, sunscreen,   */ /* shampoo) — real proportion ~3.3 : 1 height : width                  */ /* ------------------------------------------------------------------ */ const BOTTLE_LABEL_R = 0.41;
const BOTTLE_LABEL_H = 1.78;
const BOTTLE_LABEL_Y = -0.2; // body spans y -1.15..0.98; label centred lower
function DiscCap({ capColor }) {
    _s2();
    // squat glossy flip-top disc cap with lid seam + hinge block
    const profile = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "DiscCap.useMemo[profile]": ()=>[
                [
                    0.27,
                    1.02
                ],
                [
                    0.33,
                    1.03
                ],
                [
                    0.342,
                    1.07
                ],
                [
                    0.345,
                    1.42
                ],
                [
                    0.34,
                    1.47
                ],
                [
                    0.32,
                    1.5
                ],
                [
                    0.24,
                    1.525
                ],
                [
                    0.14,
                    1.53
                ],
                [
                    0.0,
                    1.532
                ]
            ]
    }["DiscCap.useMemo[profile]"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LatheBody, {
                points: profile,
                color: capColor,
                roughness: 0.18
            }, void 0, false, {
                fileName: "[project]/src/components/three/product-model.tsx",
                lineNumber: 121,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                position: [
                    0,
                    1.35,
                    0
                ],
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("torusGeometry", {
                        args: [
                            0.346,
                            0.009,
                            12,
                            80
                        ]
                    }, void 0, false, {
                        fileName: "[project]/src/components/three/product-model.tsx",
                        lineNumber: 124,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshPhysicalMaterial", {
                        color: capColor,
                        roughness: 0.45,
                        envMapIntensity: 0.55
                    }, void 0, false, {
                        fileName: "[project]/src/components/three/product-model.tsx",
                        lineNumber: 125,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/three/product-model.tsx",
                lineNumber: 123,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                position: [
                    0,
                    1.44,
                    -0.33
                ],
                castShadow: true,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("boxGeometry", {
                        args: [
                            0.2,
                            0.1,
                            0.07
                        ]
                    }, void 0, false, {
                        fileName: "[project]/src/components/three/product-model.tsx",
                        lineNumber: 129,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshPhysicalMaterial", {
                        color: capColor,
                        roughness: 0.32,
                        envMapIntensity: 1
                    }, void 0, false, {
                        fileName: "[project]/src/components/three/product-model.tsx",
                        lineNumber: 130,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/three/product-model.tsx",
                lineNumber: 128,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/three/product-model.tsx",
        lineNumber: 120,
        columnNumber: 5
    }, this);
}
_s2(DiscCap, "POWtLbm+m7u3YaKKcDJGTqmmNc0=");
_c2 = DiscCap;
function BottleProduct({ product, texture }) {
    _s3();
    const body = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "BottleProduct.useMemo[body]": ()=>[
                // base (slight standing ring)
                [
                    0.0,
                    -1.15
                ],
                [
                    0.3,
                    -1.15
                ],
                [
                    0.365,
                    -1.145
                ],
                [
                    0.4,
                    -1.13
                ],
                // straight wall
                [
                    0.405,
                    -0.9
                ],
                [
                    0.405,
                    0.4
                ],
                // gentle shoulder
                [
                    0.4,
                    0.55
                ],
                [
                    0.385,
                    0.68
                ],
                [
                    0.35,
                    0.8
                ],
                [
                    0.3,
                    0.88
                ],
                [
                    0.27,
                    0.92
                ],
                [
                    0.26,
                    0.96
                ],
                [
                    0.26,
                    1.02
                ],
                [
                    0.0,
                    1.02
                ]
            ]
    }["BottleProduct.useMemo[body]"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LatheBody, {
                points: body
            }, void 0, false, {
                fileName: "[project]/src/components/three/product-model.tsx",
                lineNumber: 161,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DiscCap, {
                capColor: product.capColor
            }, void 0, false, {
                fileName: "[project]/src/components/three/product-model.tsx",
                lineNumber: 162,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(WrapLabel, {
                texture: texture,
                radius: BOTTLE_LABEL_R,
                height: BOTTLE_LABEL_H,
                y: BOTTLE_LABEL_Y
            }, void 0, false, {
                fileName: "[project]/src/components/three/product-model.tsx",
                lineNumber: 163,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/three/product-model.tsx",
        lineNumber: 160,
        columnNumber: 5
    }, this);
}
_s3(BottleProduct, "yELrB/E2TLfiU6I8Pw+1hJLtnzY=");
_c3 = BottleProduct;
/* ------------------------------------------------------------------ */ /* lip balm tube — slim, knurled white screw cap                       */ /* ------------------------------------------------------------------ */ const TUBE_LABEL_R = 0.218;
const TUBE_LABEL_H = 1.05;
const TUBE_LABEL_Y = -0.28;
function KnurledCap({ capColor, accent }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                castShadow: true,
                position: [
                    0,
                    0.78,
                    0
                ],
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("cylinderGeometry", {
                        args: [
                            0.225,
                            0.225,
                            0.42,
                            26
                        ]
                    }, void 0, false, {
                        fileName: "[project]/src/components/three/product-model.tsx",
                        lineNumber: 181,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshPhysicalMaterial", {
                        color: capColor,
                        roughness: 0.24,
                        clearcoat: 0.7,
                        envMapIntensity: 1.05,
                        flatShading: true
                    }, void 0, false, {
                        fileName: "[project]/src/components/three/product-model.tsx",
                        lineNumber: 182,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/three/product-model.tsx",
                lineNumber: 180,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                castShadow: true,
                position: [
                    0,
                    0.99,
                    0
                ],
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("sphereGeometry", {
                        args: [
                            0.225,
                            40,
                            16,
                            0,
                            Math.PI * 2,
                            0,
                            Math.PI / 2.6
                        ]
                    }, void 0, false, {
                        fileName: "[project]/src/components/three/product-model.tsx",
                        lineNumber: 186,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshPhysicalMaterial", {
                        color: capColor,
                        roughness: 0.22,
                        clearcoat: 0.8,
                        envMapIntensity: 1.05
                    }, void 0, false, {
                        fileName: "[project]/src/components/three/product-model.tsx",
                        lineNumber: 187,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/three/product-model.tsx",
                lineNumber: 185,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                position: [
                    0,
                    0.55,
                    0
                ],
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("cylinderGeometry", {
                        args: [
                            0.208,
                            0.208,
                            0.07,
                            48
                        ]
                    }, void 0, false, {
                        fileName: "[project]/src/components/three/product-model.tsx",
                        lineNumber: 191,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                        color: accent,
                        roughness: 0.35,
                        metalness: 0.1
                    }, void 0, false, {
                        fileName: "[project]/src/components/three/product-model.tsx",
                        lineNumber: 192,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/three/product-model.tsx",
                lineNumber: 190,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/three/product-model.tsx",
        lineNumber: 178,
        columnNumber: 5
    }, this);
}
_c4 = KnurledCap;
function TubeProduct({ product, texture }) {
    _s4();
    const body = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "TubeProduct.useMemo[body]": ()=>[
                [
                    0.0,
                    -1.12
                ],
                [
                    0.13,
                    -1.12
                ],
                [
                    0.175,
                    -1.1
                ],
                [
                    0.205,
                    -1.05
                ],
                [
                    0.21,
                    -0.95
                ],
                [
                    0.21,
                    0.3
                ],
                [
                    0.205,
                    0.4
                ],
                [
                    0.19,
                    0.48
                ],
                [
                    0.175,
                    0.53
                ],
                [
                    0.17,
                    0.57
                ],
                [
                    0.0,
                    0.57
                ]
            ]
    }["TubeProduct.useMemo[body]"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LatheBody, {
                points: body
            }, void 0, false, {
                fileName: "[project]/src/components/three/product-model.tsx",
                lineNumber: 217,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(KnurledCap, {
                capColor: product.capColor,
                accent: product.accent
            }, void 0, false, {
                fileName: "[project]/src/components/three/product-model.tsx",
                lineNumber: 218,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(WrapLabel, {
                texture: texture,
                radius: TUBE_LABEL_R,
                height: TUBE_LABEL_H,
                y: TUBE_LABEL_Y
            }, void 0, false, {
                fileName: "[project]/src/components/three/product-model.tsx",
                lineNumber: 219,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/three/product-model.tsx",
        lineNumber: 216,
        columnNumber: 5
    }, this);
}
_s4(TubeProduct, "yELrB/E2TLfiU6I8Pw+1hJLtnzY=");
_c5 = TubeProduct;
/* ------------------------------------------------------------------ */ /* hair food jar — squat wide jar with dome screw lid                  */ /* ------------------------------------------------------------------ */ const JAR_LABEL_R = 0.515;
const JAR_LABEL_H = 0.42;
const JAR_LABEL_Y = -0.18;
function DomeLid({ capColor }) {
    _s5();
    const dome = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "DomeLid.useMemo[dome]": ()=>[
                [
                    0.53,
                    0.16
                ],
                [
                    0.545,
                    0.2
                ],
                [
                    0.55,
                    0.28
                ],
                [
                    0.545,
                    0.38
                ],
                [
                    0.52,
                    0.46
                ],
                [
                    0.44,
                    0.53
                ],
                [
                    0.3,
                    0.575
                ],
                [
                    0.0,
                    0.585
                ]
            ]
    }["DomeLid.useMemo[dome]"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                castShadow: true,
                position: [
                    0,
                    0.22,
                    0
                ],
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("cylinderGeometry", {
                        args: [
                            0.545,
                            0.53,
                            0.13,
                            40
                        ]
                    }, void 0, false, {
                        fileName: "[project]/src/components/three/product-model.tsx",
                        lineNumber: 250,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshPhysicalMaterial", {
                        color: capColor,
                        roughness: 0.26,
                        clearcoat: 0.7,
                        envMapIntensity: 1.05,
                        flatShading: true
                    }, void 0, false, {
                        fileName: "[project]/src/components/three/product-model.tsx",
                        lineNumber: 251,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/three/product-model.tsx",
                lineNumber: 249,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LatheBody, {
                points: dome,
                color: capColor,
                roughness: 0.2
            }, void 0, false, {
                fileName: "[project]/src/components/three/product-model.tsx",
                lineNumber: 253,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/three/product-model.tsx",
        lineNumber: 247,
        columnNumber: 5
    }, this);
}
_s5(DomeLid, "KvIZblaDc/MK16prYAdMGqg3Z4o=");
_c6 = DomeLid;
function JarProduct({ product, texture }) {
    _s6();
    const body = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "JarProduct.useMemo[body]": ()=>[
                [
                    0.0,
                    -0.39
                ],
                [
                    0.34,
                    -0.39
                ],
                [
                    0.45,
                    -0.385
                ],
                [
                    0.5,
                    -0.37
                ],
                [
                    0.51,
                    -0.3
                ],
                [
                    0.51,
                    0.02
                ],
                [
                    0.5,
                    0.1
                ],
                [
                    0.47,
                    0.15
                ],
                [
                    0.44,
                    0.16
                ],
                [
                    0.0,
                    0.16
                ]
            ]
    }["JarProduct.useMemo[body]"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LatheBody, {
                points: body
            }, void 0, false, {
                fileName: "[project]/src/components/three/product-model.tsx",
                lineNumber: 276,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DomeLid, {
                capColor: product.capColor
            }, void 0, false, {
                fileName: "[project]/src/components/three/product-model.tsx",
                lineNumber: 277,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(WrapLabel, {
                texture: texture,
                radius: JAR_LABEL_R,
                height: JAR_LABEL_H,
                y: JAR_LABEL_Y
            }, void 0, false, {
                fileName: "[project]/src/components/three/product-model.tsx",
                lineNumber: 278,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/three/product-model.tsx",
        lineNumber: 275,
        columnNumber: 5
    }, this);
}
_s6(JarProduct, "yELrB/E2TLfiU6I8Pw+1hJLtnzY=");
_c7 = JarProduct;
/* ------------------------------------------------------------------ */ /* sanitary pads — soft pillow sachet (flow-wrap pack)                 */ /* ------------------------------------------------------------------ */ const PILLOW_W = 2.1; // matches real pack 1.3:1
const PILLOW_H = 1.59;
const PILLOW_BULGE = 0.24;
/** Pillow face: a plane pushed out with a soft dome profile. The printed film
 *  texture maps 1:1 (no distortion) and the silhouette stays rectangular like
 *  a real flow-wrapped sachet. */ function PillowFace({ texture, back = false }) {
    _s7();
    const geo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "PillowFace.useMemo[geo]": ()=>{
            const g = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PlaneGeometry"](PILLOW_W, PILLOW_H, 32, 26);
            const pos = g.attributes.position;
            for(let i = 0; i < pos.count; i++){
                const x = pos.getX(i);
                const y = pos.getY(i);
                const nx = x / (PILLOW_W / 2);
                const ny = y / (PILLOW_H / 2);
                const d = Math.min(1, nx * nx + ny * ny);
                const z = PILLOW_BULGE * Math.pow(1 - d, 0.55);
                pos.setZ(i, back ? -z : z);
            }
            g.computeVertexNormals();
            return g;
        }
    }["PillowFace.useMemo[geo]"], [
        back
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
        geometry: geo,
        castShadow: true,
        rotation: [
            0,
            back ? Math.PI : 0,
            0
        ],
        renderOrder: 1,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshPhysicalMaterial", {
            map: texture,
            roughness: 0.34,
            metalness: 0,
            clearcoat: 0.4,
            clearcoatRoughness: 0.35,
            envMapIntensity: 0.95
        }, void 0, false, {
            fileName: "[project]/src/components/three/product-model.tsx",
            lineNumber: 318,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/three/product-model.tsx",
        lineNumber: 317,
        columnNumber: 5
    }, this);
}
_s7(PillowFace, "piii1S6cZ4PIVk7/qHfg4oHu94E=");
_c8 = PillowFace;
/** Crimped seal cord that follows the rounded-rect outline of the sachet. */ function CrimpRing() {
    _s8();
    const path = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "CrimpRing.useMemo[path]": ()=>{
            const w = PILLOW_W / 2 + 0.012;
            const h = PILLOW_H / 2 + 0.012;
            const r = 0.26;
            const pts = [];
            const seg = {
                "CrimpRing.useMemo[path].seg": (x0, y0, x1, y1, n = 5)=>{
                    for(let i = 0; i <= n; i++)pts.push(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, 0));
                }
            }["CrimpRing.useMemo[path].seg"];
            const arc = {
                "CrimpRing.useMemo[path].arc": (cx, cy, a0, a1)=>{
                    for(let i = 0; i <= 5; i++){
                        const a = a0 + (a1 - a0) * i / 5;
                        pts.push(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](cx + Math.cos(a) * r, cy + Math.sin(a) * r, 0));
                    }
                }
            }["CrimpRing.useMemo[path].arc"];
            seg(-w + r, -h, w - r, -h);
            arc(w - r, -h + r, -Math.PI / 2, 0);
            seg(w, -h + r, w, h - r);
            arc(w - r, h - r, 0, Math.PI / 2);
            seg(w - r, h, -w + r, h);
            arc(-w + r, h - r, Math.PI / 2, Math.PI);
            seg(-w, h - r, -w, -h + r);
            arc(-w + r, -h + r, Math.PI, Math.PI * 1.5);
            return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CatmullRomCurve3"](pts, true);
        }
    }["CrimpRing.useMemo[path]"], []);
    const geo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "CrimpRing.useMemo[geo]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TubeGeometry"](path, 220, 0.085, 10, true)
    }["CrimpRing.useMemo[geo]"], [
        path
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
        geometry: geo,
        castShadow: true,
        scale: [
            1,
            1,
            0.85
        ],
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshPhysicalMaterial", {
            color: "#e3e6ea",
            roughness: 0.42,
            clearcoat: 0.35,
            envMapIntensity: 0.9
        }, void 0, false, {
            fileName: "[project]/src/components/three/product-model.tsx",
            lineNumber: 359,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/three/product-model.tsx",
        lineNumber: 358,
        columnNumber: 5
    }, this);
}
_s8(CrimpRing, "vBMRINyhXG1L/yqwG70Zp5vVJa0=");
_c9 = CrimpRing;
function PackProduct({ texture }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PillowFace, {
                texture: texture
            }, void 0, false, {
                fileName: "[project]/src/components/three/product-model.tsx",
                lineNumber: 367,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PillowFace, {
                texture: texture,
                back: true
            }, void 0, false, {
                fileName: "[project]/src/components/three/product-model.tsx",
                lineNumber: 368,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CrimpRing, {}, void 0, false, {
                fileName: "[project]/src/components/three/product-model.tsx",
                lineNumber: 369,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/three/product-model.tsx",
        lineNumber: 366,
        columnNumber: 5
    }, this);
}
_c10 = PackProduct;
const PRODUCT_FLOOR = -1.15;
function FloorGlow({ accent, y, radius = 1.7 }) {
    _s9();
    const tint = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "FloorGlow.useMemo[tint]": ()=>{
            const c = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](accent);
            c.lerp(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]("#ffffff"), 0.55);
            return c;
        }
    }["FloorGlow.useMemo[tint]"], [
        accent
    ]);
    const texture = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "FloorGlow.useMemo[texture]": ()=>{
            const c = document.createElement("canvas");
            c.width = c.height = 256;
            const ctx = c.getContext("2d");
            if (ctx) {
                const g = ctx.createRadialGradient(128, 128, 12, 128, 128, 128);
                g.addColorStop(0, "rgba(255,255,255,0.9)");
                g.addColorStop(0.32, "rgba(255,255,255,0.28)");
                g.addColorStop(1, "rgba(255,255,255,0)");
                ctx.fillStyle = g;
                ctx.fillRect(0, 0, 256, 256);
            }
            const t = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CanvasTexture"](c);
            t.colorSpace = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SRGBColorSpace"];
            return t;
        }
    }["FloorGlow.useMemo[texture]"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
        rotation: [
            -Math.PI / 2,
            0,
            0
        ],
        position: [
            0,
            y + 0.001,
            0
        ],
        renderOrder: -1,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circleGeometry", {
                args: [
                    radius,
                    48
                ]
            }, void 0, false, {
                fileName: "[project]/src/components/three/product-model.tsx",
                lineNumber: 404,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshBasicMaterial", {
                map: texture,
                color: tint,
                transparent: true,
                opacity: 0.26,
                depthWrite: false,
                blending: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AdditiveBlending"]
            }, void 0, false, {
                fileName: "[project]/src/components/three/product-model.tsx",
                lineNumber: 405,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/three/product-model.tsx",
        lineNumber: 403,
        columnNumber: 5
    }, this);
}
_s9(FloorGlow, "4lccjBWzwVc4V8JZHFdAZPYtBCQ=");
_c11 = FloorGlow;
/* ------------------------------------------------------------------ */ /* root component                                                      */ /* ------------------------------------------------------------------ */ const SHAPE_OFFSET = {
    bottle: 0,
    tube: -0.03,
    jar: -0.76,
    pack: -0.355
};
function ProductModel({ product, spin = 0.25, ...props }) {
    _s10();
    const group = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const wrapSrc = (product.label3d ?? "/products/shea-butter-vanilla/label-wrap.webp").replace("label.webp", "label-wrap.webp");
    const texture = useLabelTexture(wrapSrc);
    // Premium display motion: gentle sway keeping the label facing the camera.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"])({
        "ProductModel.useFrame": (state)=>{
            if (!group.current) return;
            const t = state.clock.elapsedTime;
            group.current.rotation.y = Math.sin(t * 0.45) * 0.38 + Math.sin(t * 0.13) * 0.08;
            group.current.rotation.z = Math.sin(t * 0.3) * 0.012;
        }
    }["ProductModel.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        ref: group,
        ...props,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
            position: [
                0,
                SHAPE_OFFSET[product.shape] ?? 0,
                0
            ],
            children: [
                product.shape === "bottle" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BottleProduct, {
                    product: product,
                    texture: texture
                }, void 0, false, {
                    fileName: "[project]/src/components/three/product-model.tsx",
                    lineNumber: 454,
                    columnNumber: 40
                }, this),
                product.shape === "tube" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TubeProduct, {
                    product: product,
                    texture: texture
                }, void 0, false, {
                    fileName: "[project]/src/components/three/product-model.tsx",
                    lineNumber: 455,
                    columnNumber: 38
                }, this),
                product.shape === "jar" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(JarProduct, {
                    product: product,
                    texture: texture
                }, void 0, false, {
                    fileName: "[project]/src/components/three/product-model.tsx",
                    lineNumber: 456,
                    columnNumber: 37
                }, this),
                product.shape === "pack" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PackProduct, {
                    texture: texture
                }, void 0, false, {
                    fileName: "[project]/src/components/three/product-model.tsx",
                    lineNumber: 457,
                    columnNumber: 38
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/three/product-model.tsx",
            lineNumber: 453,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/three/product-model.tsx",
        lineNumber: 452,
        columnNumber: 5
    }, this);
}
_s10(ProductModel, "09fbuJWNHpzhiOjDACpItZRU0aw=", false, function() {
    return [
        useLabelTexture,
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"]
    ];
});
_c12 = ProductModel;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9, _c10, _c11, _c12;
__turbopack_context__.k.register(_c, "WrapLabel");
__turbopack_context__.k.register(_c1, "LatheBody");
__turbopack_context__.k.register(_c2, "DiscCap");
__turbopack_context__.k.register(_c3, "BottleProduct");
__turbopack_context__.k.register(_c4, "KnurledCap");
__turbopack_context__.k.register(_c5, "TubeProduct");
__turbopack_context__.k.register(_c6, "DomeLid");
__turbopack_context__.k.register(_c7, "JarProduct");
__turbopack_context__.k.register(_c8, "PillowFace");
__turbopack_context__.k.register(_c9, "CrimpRing");
__turbopack_context__.k.register(_c10, "PackProduct");
__turbopack_context__.k.register(_c11, "FloorGlow");
__turbopack_context__.k.register(_c12, "ProductModel");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/three/hero-scene.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "HeroScene",
    ()=>HeroScene,
    "PreloadTextures",
    ()=>PreloadTextures,
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$react$2d$three$2d$fiber$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/react-three-fiber.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export F as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$ContactShadows$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/core/ContactShadows.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Environment$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/core/Environment.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Float$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/core/Float.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Lightformer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/core/Lightformer.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Sparkles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/core/Sparkles.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Texture$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/core/Texture.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$three$2f$product$2d$model$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/three/product-model.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
function CameraRig({ intensity = 0.35, children }) {
    _s();
    const group = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"])({
        "CameraRig.useFrame": (state, delta)=>{
            if (!group.current) return;
            const targetX = state.pointer.x * intensity;
            const targetY = 0.25 + state.pointer.y * intensity * 0.5;
            group.current.rotation.y = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].damp(group.current.rotation.y, targetX * 0.6, 2, delta);
            group.current.position.x = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].damp(group.current.position.x, targetX * 0.3, 2, delta);
            group.current.rotation.x = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].damp(group.current.rotation.x, -targetY * 0.2, 2, delta);
        }
    }["CameraRig.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        ref: group,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/three/hero-scene.tsx",
        lineNumber: 20,
        columnNumber: 10
    }, this);
}
_s(CameraRig, "wIQ0TzBcBbrr+qLtNjBx4XhJcj0=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"]
    ];
});
_c = CameraRig;
function StudioLights({ accent = "#18B77A" }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ambientLight", {
                intensity: 0.55
            }, void 0, false, {
                fileName: "[project]/src/components/three/hero-scene.tsx",
                lineNumber: 26,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("spotLight", {
                position: [
                    6,
                    8,
                    6
                ],
                intensity: 140,
                angle: 0.45,
                penumbra: 1,
                color: "#ffffff",
                castShadow: true
            }, void 0, false, {
                fileName: "[project]/src/components/three/hero-scene.tsx",
                lineNumber: 27,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("pointLight", {
                position: [
                    -6,
                    2,
                    -4
                ],
                intensity: 40,
                color: accent
            }, void 0, false, {
                fileName: "[project]/src/components/three/hero-scene.tsx",
                lineNumber: 28,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("pointLight", {
                position: [
                    4,
                    -3,
                    4
                ],
                intensity: 18,
                color: "#5fd0ff"
            }, void 0, false, {
                fileName: "[project]/src/components/three/hero-scene.tsx",
                lineNumber: 29,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Environment$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Environment"], {
                resolution: 128,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Lightformer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Lightformer"], {
                        intensity: 3,
                        position: [
                            0,
                            5,
                            0
                        ],
                        "rotation-x": Math.PI / 2,
                        scale: [
                            8,
                            8,
                            1
                        ],
                        color: "#ffffff"
                    }, void 0, false, {
                        fileName: "[project]/src/components/three/hero-scene.tsx",
                        lineNumber: 31,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Lightformer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Lightformer"], {
                        intensity: 2.4,
                        position: [
                            -5,
                            1,
                            -1
                        ],
                        "rotation-y": Math.PI / 2,
                        scale: [
                            6,
                            2,
                            1
                        ],
                        color: "#dff5ff"
                    }, void 0, false, {
                        fileName: "[project]/src/components/three/hero-scene.tsx",
                        lineNumber: 32,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Lightformer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Lightformer"], {
                        intensity: 1.6,
                        position: [
                            5,
                            1,
                            0
                        ],
                        "rotation-y": -Math.PI / 2,
                        scale: [
                            6,
                            2,
                            1
                        ],
                        color: accent
                    }, void 0, false, {
                        fileName: "[project]/src/components/three/hero-scene.tsx",
                        lineNumber: 33,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Lightformer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Lightformer"], {
                        intensity: 1.2,
                        position: [
                            0,
                            2,
                            5
                        ],
                        scale: [
                            6,
                            3,
                            1
                        ],
                        color: "#ffffff"
                    }, void 0, false, {
                        fileName: "[project]/src/components/three/hero-scene.tsx",
                        lineNumber: 34,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/three/hero-scene.tsx",
                lineNumber: 30,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
_c1 = StudioLights;
/** Tracks container visibility so the render loop can pause off-screen. */ function useInView() {
    _s1();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [inView, setInView] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useInView.useEffect": ()=>{
            const el = ref.current;
            if (!el) return;
            const io = new IntersectionObserver({
                "useInView.useEffect": ([entry])=>setInView(entry.isIntersecting)
            }["useInView.useEffect"], {
                threshold: 0.02
            });
            io.observe(el);
            return ({
                "useInView.useEffect": ()=>io.disconnect()
            })["useInView.useEffect"];
        }
    }["useInView.useEffect"], []);
    return {
        ref,
        inView
    };
}
_s1(useInView, "85vblIWJVLnrx9BR1luIDv8YoKw=");
function HeroScene({ product, className, interactive = true, spin = 0.25, float = true, cameraPosition = [
    0,
    0.25,
    7.8
], scale = 1, paused = false }) {
    _s2();
    const { ref, inView } = useInView();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: className,
        style: {
            pointerEvents: "none"
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$react$2d$three$2d$fiber$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Canvas"], {
            shadows: true,
            dpr: [
                1,
                1.5
            ],
            camera: {
                position: cameraPosition,
                fov: 34
            },
            gl: {
                antialias: true,
                alpha: true,
                powerPreference: "high-performance"
            },
            style: {
                pointerEvents: "none"
            },
            frameloop: inView && !paused ? "always" : "never",
            onCreated: ({ camera })=>camera.lookAt(0, -0.55, 0),
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
                fallback: null,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(StudioLights, {
                        accent: product.accent
                    }, void 0, false, {
                        fileName: "[project]/src/components/three/hero-scene.tsx",
                        lineNumber: 89,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CameraRig, {
                        intensity: interactive ? 0.5 : 0,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Float$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Float"], {
                            speed: float ? 1.6 : 0,
                            rotationIntensity: float ? 0.25 : 0,
                            floatIntensity: float ? 0.9 : 0,
                            floatingRange: float ? [
                                -0.18,
                                0.18
                            ] : [
                                0,
                                0
                            ],
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$three$2f$product$2d$model$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProductModel"], {
                                product: product,
                                spin: spin,
                                scale: scale,
                                position: [
                                    0,
                                    -0.35,
                                    0
                                ]
                            }, void 0, false, {
                                fileName: "[project]/src/components/three/hero-scene.tsx",
                                lineNumber: 97,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/three/hero-scene.tsx",
                            lineNumber: 91,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/three/hero-scene.tsx",
                        lineNumber: 90,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Sparkles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Sparkles"], {
                        count: 60,
                        scale: [
                            9,
                            7,
                            5
                        ],
                        size: 2.2,
                        speed: 0.25,
                        opacity: 0.5,
                        color: "#37E5A1",
                        position: [
                            0,
                            0.5,
                            -1
                        ]
                    }, void 0, false, {
                        fileName: "[project]/src/components/three/hero-scene.tsx",
                        lineNumber: 100,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Sparkles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Sparkles"], {
                        count: 26,
                        scale: [
                            11,
                            8,
                            6
                        ],
                        size: 1.6,
                        speed: 0.15,
                        opacity: 0.35,
                        color: "#ffffff"
                    }, void 0, false, {
                        fileName: "[project]/src/components/three/hero-scene.tsx",
                        lineNumber: 109,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$three$2f$product$2d$model$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FloorGlow"], {
                        accent: product.accent,
                        y: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$three$2f$product$2d$model$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PRODUCT_FLOOR"] - 0.4,
                        radius: 2.1
                    }, void 0, false, {
                        fileName: "[project]/src/components/three/hero-scene.tsx",
                        lineNumber: 110,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$ContactShadows$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ContactShadows"], {
                        position: [
                            0,
                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$three$2f$product$2d$model$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PRODUCT_FLOOR"] - 0.38,
                            0
                        ],
                        opacity: 0.8,
                        scale: 12,
                        blur: 2.6,
                        far: 4,
                        color: "#02040a"
                    }, void 0, false, {
                        fileName: "[project]/src/components/three/hero-scene.tsx",
                        lineNumber: 111,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/three/hero-scene.tsx",
                lineNumber: 88,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/three/hero-scene.tsx",
            lineNumber: 79,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/three/hero-scene.tsx",
        lineNumber: 78,
        columnNumber: 5
    }, this);
}
_s2(HeroScene, "oyd/E8SD7Fx4uOp6P7gVV2pVlaE=", false, function() {
    return [
        useInView
    ];
});
_c2 = HeroScene;
const __TURBOPACK__default__export__ = HeroScene;
function PreloadTextures() {
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Texture$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTexture"].preload("/products/shea-butter-vanilla/label-wrap.webp");
    return null;
}
_c3 = PreloadTextures;
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "CameraRig");
__turbopack_context__.k.register(_c1, "StudioLights");
__turbopack_context__.k.register(_c2, "HeroScene");
__turbopack_context__.k.register(_c3, "PreloadTextures");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/three/hero-scene.tsx [app-client] (ecmascript, next/dynamic entry)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/components/three/hero-scene.tsx [app-client] (ecmascript)"));
}),
]);

//# sourceMappingURL=src_components_three_d65a4988._.js.map