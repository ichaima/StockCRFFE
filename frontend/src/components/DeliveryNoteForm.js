import React, { useState } from 'react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import crffeLogo from '../images/crffeLogo.jpg';
import './DeliveryNoteForm.css';

const DeliveryNoteForm = () => {
  const [fields, setFields] = useState({
    number: '',
    date: '',
    name: '',
    department: '',
    items: Array.from({ length: 10 }, () => ({
      itemType: '',
      reference: '',
      quantity: '',
    })),
    signature: '',
  });

  const handleChange = (event, index) => {
    const { name, value } = event.target;
    if (name.startsWith('itemType')) {
      const idx = parseInt(name.split('-')[1], 10);
      setFields(prevFields => {
        const newItems = [...prevFields.items];
        newItems[idx].itemType = value;
        return { ...prevFields, items: newItems };
      });
    } else if (name.startsWith('reference')) {
      const idx = parseInt(name.split('-')[1], 10);
      setFields(prevFields => {
        const newItems = [...prevFields.items];
        newItems[idx].reference = value;
        return { ...prevFields, items: newItems };
      });
    } else if (name.startsWith('quantity')) {
      const idx = parseInt(name.split('-')[1], 10);
      setFields(prevFields => {
        const newItems = [...prevFields.items];
        newItems[idx].quantity = value;
        return { ...prevFields, items: newItems };
      });
    } else {
      setFields(prevFields => ({ ...prevFields, [name]: value }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const doc = new jsPDF();
    doc.addImage(crffeLogo, 'JPEG', 10, 10, 50, 20); // Logo at the top-left corner
    doc.setFontSize(18);
    doc.text('Bon de livraison', 105, 25, { align: 'center' }); // Centered title

    doc.setFontSize(12);
    doc.text(`Numéro : ${fields.number}`, 10, 40);
    doc.text(`Date : ${fields.date}`, 10, 50);
    doc.text(`Nom et prénom : ${fields.name}`, 10, 60);
    doc.text(`Département : ${fields.department}`, 10, 70);

    doc.autoTable({
      startY: 80,
      head: [['N°', 'Type de produit', 'Référence', 'Quantité']],
      body: fields.items.map((item, index) => [
        index + 1,
        item.itemType,
        item.reference,
        item.quantity,
      ]),
    });

    doc.text(`Signature et cachet :`, 10, doc.autoTable.previous.finalY + 20);

    doc.save('delivery-note.pdf');
  };

  return (
    <form onSubmit={handleSubmit} className="delivery-note-form">
      <div className="header">
        <img src={crffeLogo} alt="CRFFE Logo" className="crffe-logo" />
        <h2 className="title">Bon de livraison</h2>
      </div>
      <div className="form-group">
        <label>Numéro :</label>
        <input
          type="text"
          name="number"
          value={fields.number}
          onChange={handleChange}
        />
      </div>
      <div className="form-group">
        <label>Date :</label>
        <input
          type="date"
          name="date"
          value={fields.date}
          onChange={handleChange}
        />
      </div>
      <div className="form-group">
        <label>Nom et prénom :</label>
        <input
          type="text"
          name="name"
          value={fields.name}
          onChange={handleChange}
        />
      </div>
      <div className="form-group">
        <label>Département :</label>
        <input
          type="text"
          name="department"
          value={fields.department}
          onChange={handleChange}
        />
      </div>
      <table>
        <thead>
          <tr>
            <th>N°</th>
            <th>Type de produit</th>
            <th>Référence</th>
            <th>Quantité</th>
          </tr>
        </thead>
        <tbody>
          {fields.items.map((item, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>
                <input
                  type="text"
                  name={`itemType-${index}`}
                  value={item.itemType}
                  onChange={(e) => handleChange(e, index)}
                />
              </td>
              <td>
                <input
                  type="text"
                  name={`reference-${index}`}
                  value={item.reference}
                  onChange={(e) => handleChange(e, index)}
                />
              </td>
              <td>
                <input
                  type="number"
                  name={`quantity-${index}`}
                  value={item.quantity}
                  onChange={(e) => handleChange(e, index)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="signature">
        <label>Signature et cachet :</label>
        <div className="signature-space"></div>
      </div>
      <button type="submit">Télécharger</button>
    </form>
  );
};

export default DeliveryNoteForm;

