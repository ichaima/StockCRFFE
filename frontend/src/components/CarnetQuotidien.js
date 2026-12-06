import React, { useState } from 'react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import './CarnetQuotidien.css';

const CarnetForm = () => {
    const [formData, setFormData] = useState({
      serialNumber: '',
      material: '',
      entryQuantity: '',
      entryDate: '',
      purchasePrice: '',
      documents: '',
      exitQuantity: '',
      exitDate: '',
      exitReason: '',
      exitValue: '',
      remainingQuantity: '',
      pageNumber: '',
      referenceSerialNumber: '',
      beneficiaryService: '',
      remarks: '',
    });
  
    const handleChange = (e) => {
      const { name, value } = e.target;
      setFormData({ ...formData, [name]: value });
    };
  
    const handleSubmit = (e) => {
      e.preventDefault();
      const doc = new jsPDF('landscape');
  
      doc.setFontSize(18);
      doc.text('Le Carnet Journalier', 140, 10, { align: 'center' });
  
      doc.autoTable({
        startY: 20,
        head: [
          [
            { content: 'Numéro', colSpan: 1, styles: { halign: 'center', fillColor: [100, 100, 255] } },
            { content: 'Produits', colSpan: 1, styles: { halign: 'center', fillColor: [100, 100, 255] } },
            { content: 'Entrée des produits', colSpan: 4, styles: { halign: 'center', fillColor: [100, 100, 255] } },
            { content: 'Sortie des produits', colSpan: 5, styles: { halign: 'center', fillColor: [100, 100, 255] } },
            { content: 'Référence au carnet d\'affectation', colSpan: 3, styles: { halign: 'center', fillColor: [100, 100, 255] } },
            { content: 'Remarques', colSpan: 1, styles: { halign: 'center', fillColor: [100, 100, 255] } },
          ],
          [
            'Numéro', 'Produits',
            'Quantité', 'Date d\'entrée', 'Prix d\'achat', 'Documents',
            'Quantité', 'Date de sortie', 'Raison de sortie', 'Valeur d\'achat', 'Quantité restante',
            'Numéro de page', 'Numéro de série', 'Service bénéficiaire',
            'Remarques'
          ]
        ],
        body: [
          [
            formData.serialNumber, formData.material,
            formData.entryQuantity, formData.entryDate, formData.purchasePrice, formData.documents,
            formData.exitQuantity, formData.exitDate, formData.exitReason, formData.exitValue, formData.remainingQuantity,
            formData.pageNumber, formData.referenceSerialNumber, formData.beneficiaryService,
            formData.remarks
          ]
        ],
        theme: 'grid'
      });
  
      doc.save('carnet-journalier.pdf');
    };
  
    return (
      <div className="carnet-form">
        <h1>Le Carnet Journalier</h1>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Numéro:</label>
            <input type="text" name="serialNumber" value={formData.serialNumber} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Produits:</label>
            <input type="text" name="material" value={formData.material} onChange={handleChange} />
          </div>
          <h2>Entrée des produits</h2>
          <div className="form-group">
            <label>Quantité:</label>
            <input type="text" name="entryQuantity" value={formData.entryQuantity} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Date d'entrée:</label>
            <input type="date" name="entryDate" value={formData.entryDate} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Prix d'achat:</label>
            <input type="text" name="purchasePrice" value={formData.purchasePrice} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Documents:</label>
            <input type="text" name="documents" value={formData.documents} onChange={handleChange} />
          </div>
          <h2>Sortie des produits</h2>
          <div className="form-group">
            <label>Quantité:</label>
            <input type="text" name="exitQuantity" value={formData.exitQuantity} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Date de sortie:</label>
            <input type="date" name="exitDate" value={formData.exitDate} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Raison de sortie:</label>
            <input type="text" name="exitReason" value={formData.exitReason} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Valeur d'achat:</label>
            <input type="text" name="exitValue" value={formData.exitValue} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Quantité restante:</label>
            <input type="text" name="remainingQuantity" value={formData.remainingQuantity} onChange={handleChange} />
          </div>
          <h2>Référence au carnet d'affectation</h2>
          <div className="form-group">
            <label>Numéro de page:</label>
            <input type="text" name="pageNumber" value={formData.pageNumber} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Numéro de série:</label>
            <input type="text" name="referenceSerialNumber" value={formData.referenceSerialNumber} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Service bénéficiaire:</label>
            <input type="text" name="beneficiaryService" value={formData.beneficiaryService} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Remarques:</label>
            <input type="text" name="remarks" value={formData.remarks} onChange={handleChange} />
          </div>
          <button type="submit">Télécharger</button>
        </form>
      </div>
    );
  };
export default CarnetForm;
