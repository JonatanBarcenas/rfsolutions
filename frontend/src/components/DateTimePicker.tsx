import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { motion } from 'framer-motion';
import { Calendar, Clock, Zap } from 'lucide-react';
import { format, addDays, addWeeks, addMonths } from 'date-fns';

interface DateTimePickerProps {
  selectedDate: Date;
  onDateChange: (date: Date) => void;
}

const DateTimePicker: React.FC<DateTimePickerProps> = ({ selectedDate, onDateChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const quickSelects = [
    { label: 'Hoy', date: new Date(), icon: Zap },
    { label: 'Mañana', date: addDays(new Date(), 1), icon: Clock },
    { label: 'Próxima semana', date: addWeeks(new Date(), 1), icon: Calendar },
    { label: 'Próximo mes', date: addMonths(new Date(), 1), icon: Calendar },
  ];

  const isHistorical = selectedDate < new Date();
  const isFuture = selectedDate > new Date();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass p-6"
    >
      <h3 className="text-xl font-bold text-primary mb-4 flex items-center">
        <Calendar className="w-6 h-6 mr-2" />
        Selector de Fecha Avanzado
      </h3>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
        {quickSelects.map((select, index) => (
          <motion.button
            key={index}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onDateChange(select.date)}
            className="btn-secondary flex items-center justify-center text-sm"
          >
            <select.icon className="w-4 h-4 mr-1" />
            {select.label}
          </motion.button>
        ))}
      </div>

      <div className="relative">
        <DatePicker
          selected={selectedDate}
          onChange={(date) => date && onDateChange(date)}
          dateFormat="yyyy-MM-dd"
          className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
          calendarClassName="bg-card border border-white/20 rounded-lg text-white"
          dayClassName={(date) =>
            date < new Date() ? 'text-text-secondary' : 'text-white hover:bg-primary/20'
          }
        />
        <div className="mt-2 flex items-center space-x-2">
          <div className={`w-3 h-3 rounded-full ${isHistorical ? 'bg-success' : 'bg-text-secondary'}`}></div>
          <span className="text-sm text-text-secondary">Datos históricos disponibles</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className={`w-3 h-3 rounded-full ${isFuture ? 'bg-warning' : 'bg-text-secondary'}`}></div>
          <span className="text-sm text-text-secondary">Predicciones futuras</span>
        </div>
      </div>
    </motion.div>
  );
};

export default DateTimePicker;