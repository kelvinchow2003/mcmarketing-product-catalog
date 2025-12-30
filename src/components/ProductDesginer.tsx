"use client";

import React, { useEffect, useRef, useState } from 'react';

import * as fabric from 'fabric'; 

import { Upload, Download, X, Type, RefreshCw } from 'lucide-react';

interface ProductDesignerProps {

  productImage: string;

  onClose: () => void;

}

const ProductDesigner = ({ productImage, onClose }: ProductDesignerProps) => {

  const canvasEl = useRef<HTMLCanvasElement>(null);

  const fabricRef = useRef<fabric.Canvas | null>(null);

  useEffect(() => {

    if (!canvasEl.current) return;

    // 1. Initialize Canvas (500x500)

    const canvasInstance = new fabric.Canvas(canvasEl.current, {

      width: 500,

      height: 500,

      backgroundColor: '#ffffff',

    });

    fabricRef.current = canvasInstance;

    // 2. Load Image with "Contain" logic + Padding

    const loadProductImage = async () => {

      try {

        const img = await fabric.FabricImage.fromURL(productImage);

        // --- SCALE LOGIC ---

        const padding = 40; // Space around the product

        const maxWidth = 500 - (padding * 2);

        const maxHeight = 500 - (padding * 2);

        // Calculate scale to FIT within the padded area

        const scale = Math.min(maxWidth / img.width!, maxHeight / img.height!);

        img.scale(scale);

        // Center the image strictly

        img.set({

            left: 250, // Center X

            top: 250,  // Center Y

            originX: 'center',

            originY: 'center',

            selectable: false, // User can't move the product

            evented: false,    // User can't click the product

        });

        // Add to canvas if it still exists

        if (canvasInstance.getElement()) {

            canvasInstance.add(img);

            canvasInstance.sendObjectToBack(img);

        }

      } catch (error) {

        console.error("Failed to load image:", error);

      }

    };

    loadProductImage();

    // 3. Cleanup

    return () => {

      canvasInstance.dispose();

      fabricRef.current = null;

    };

  }, [productImage]);

  // Handle Logo Upload

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {

    const file = e.target.files?.[0];

    if (!file || !fabricRef.current) return;

    const reader = new FileReader();

    reader.onload = async (f) => {

      const data = f.target?.result as string;

      const logo = await fabric.FabricImage.fromURL(data);

      // Scale logo to a reasonable default size

      logo.scaleToWidth(150);

      // Position logo in center

      logo.set({ 

        left: 250, 

        top: 250, 

        originX: 'center',

        originY: 'center',

        cornerColor: '#3b82f6', 

        cornerSize: 12, 

        transparentCorners: false 

      });

      fabricRef.current?.add(logo);

      fabricRef.current?.setActiveObject(logo);

    };

    reader.readAsDataURL(file);

  };

  // Export Mockup

  const exportMockup = () => {

    if (!fabricRef.current) return;

    const dataURL = fabricRef.current.toDataURL({ format: 'png', quality: 1, multiplier: 1 });

    const link = document.createElement('a');

    link.download = 'MCMarketing-Mockup.png';

    link.href = dataURL;

    link.click();

  };

  // Clear Canvas (removes logos but keeps product)

  const clearCanvas = () => {

     const objects = fabricRef.current?.getObjects();

     // Remove everything except the first object (the background product)

     objects?.forEach((obj, index) => {

        if(index !== 0) fabricRef.current?.remove(obj);

     });

  };

  return (

    // MAIN MODAL CONTAINER
<div className="bg-white w-full max-w-6xl h-[90vh] md:h-auto md:aspect-video rounded-2xl shadow-2xl flex flex-col md:flex-row overflow-hidden relative animate-in fade-in zoom-in duration-300">

      {/* CLOSE BUTTON */}
<button 

        onClick={onClose} 

        className="absolute top-4 right-4 z-50 p-2 bg-white/90 backdrop-blur text-gray-600 rounded-full hover:bg-red-50 hover:text-red-600 transition shadow-sm border border-gray-200"
>
<X size={24} />
</button>

      {/* LEFT SIDE: CANVAS WORKSPACE */}
<div className="flex-1 bg-gray-100 flex items-center justify-center p-8 overflow-auto relative">
<div className="shadow-2xl border-4 border-white rounded-lg bg-white relative">
<canvas ref={canvasEl} />
<div className="absolute -bottom-8 left-0 text-xs text-gray-400 font-mono w-full text-center">

                Print Area: 500x500px
</div>
</div>
</div>

      {/* RIGHT SIDE: CONTROLS */}
<div className="w-full md:w-96 bg-white p-8 flex flex-col gap-6 border-l border-gray-100 z-10 shadow-[-10px_0_20px_rgba(0,0,0,0.02)]">
<div className="mb-4">
<h2 className="text-2xl font-bold text-gray-900">Customizer</h2>
<p className="text-gray-500 text-sm">Design your product below.</p>
</div>
<div className="space-y-4">
<label className="flex items-center justify-center gap-3 w-full p-4 bg-blue-50 text-blue-700 font-semibold rounded-xl border border-blue-200 cursor-pointer hover:bg-blue-100 transition">
<Upload size={20} />
<span>Upload Logo</span>
<input type="file" className="hidden" onChange={handleLogoUpload} accept="image/*" />
</label>
<button className="flex items-center justify-center gap-3 w-full p-4 bg-gray-50 text-gray-700 font-semibold rounded-xl border border-gray-200 hover:bg-gray-100 transition cursor-not-allowed opacity-50">
<Type size={20} />
<span>Add Text (Coming Soon)</span>
</button>
</div>
<div className="h-px bg-gray-100 my-2"></div>
<div className="mt-auto flex flex-col gap-3">
<button 

                onClick={clearCanvas}

                className="flex items-center justify-center gap-2 p-3 text-red-600 hover:bg-red-50 rounded-lg transition text-sm font-medium"
>
<RefreshCw size={16} />

                Reset Design
</button>
<button 

                onClick={exportMockup} 

                className="flex items-center justify-center gap-2 w-full p-4 bg-gray-900 text-white font-bold rounded-xl hover:bg-black transform active:scale-[0.98] transition shadow-lg hover:shadow-xl"
>
<Download size={20} />

                Download Proof
</button>
</div>
</div>
</div>

  );

};

export default ProductDesigner;
 